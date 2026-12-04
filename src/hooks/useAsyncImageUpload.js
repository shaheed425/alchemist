import { useCallback, useEffect, useRef, useState } from 'react';
import { adminApi } from '../api/adminApi.js';
import { compressUploadImage } from '../utils/imageResize.js';

/**
 * Non-blocking background image optimization & upload hook for Admin forms.
 * Starts compressing and uploading immediately on file selection so admins can
 * continue filling out form fields without waiting.
 */
export function useAsyncImageUpload({
  folder = 'general',
  maxWidth = 1600,
  initialUrl = '',
  transformFile = null,
} = {}) {
  const [status, setStatus] = useState(initialUrl ? 'uploaded' : 'idle');
  const [progress, setProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(initialUrl);
  const [uploadedUrl, setUploadedUrl] = useState(initialUrl);
  const [error, setError] = useState('');

  const optimizedFileRef = useRef(null);
  const objectUrlRef = useRef('');
  const activeRunIdRef = useRef(0);

  const revokeObjectUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = '';
    }
  };

  useEffect(() => () => revokeObjectUrl(), []);

  const performUpload = useCallback(
    async (fileToUpload, runId) => {
      setStatus('uploading');
      setProgress(0);
      setError('');
      try {
        const fd = new FormData();
        fd.append('folder', folder);
        fd.append('image', fileToUpload);
        const res = await adminApi.uploadImage(fd, (evt) => {
          if (activeRunIdRef.current !== runId || !evt.total) return;
          setProgress(Math.min(99, Math.round((evt.loaded * 100) / evt.total)));
        });
        if (activeRunIdRef.current !== runId) return;
        setProgress(100);
        setUploadedUrl(res.url);
        setStatus('uploaded');
      } catch (err) {
        if (activeRunIdRef.current !== runId) return;
        setError(err.response?.data?.message || 'Image upload failed. Please retry.');
        setStatus('error');
      }
    },
    [folder]
  );

  const selectFile = useCallback(
    async (file) => {
      if (!file) return;
      const runId = ++activeRunIdRef.current;
      revokeObjectUrl();

      const localPreview = URL.createObjectURL(file);
      objectUrlRef.current = localPreview;
      setPreviewUrl(localPreview);
      setUploadedUrl('');
      setError('');
      setProgress(0);
      setStatus('optimizing');

      const optimized = transformFile
        ? await transformFile(file).catch(() => file)
        : await compressUploadImage(file, maxWidth).catch(() => file);
      if (activeRunIdRef.current !== runId) return;

      optimizedFileRef.current = optimized;
      await performUpload(optimized, runId);
    },
    [maxWidth, performUpload, transformFile]
  );

  const retry = useCallback(() => {
    if (!optimizedFileRef.current) return;
    const runId = ++activeRunIdRef.current;
    void performUpload(optimizedFileRef.current, runId);
  }, [performUpload]);

  const remove = useCallback(() => {
    activeRunIdRef.current += 1;
    revokeObjectUrl();
    optimizedFileRef.current = null;
    setPreviewUrl('');
    setUploadedUrl('');
    setError('');
    setProgress(0);
    setStatus('idle');
  }, []);

  const reset = useCallback((url = '') => {
    activeRunIdRef.current += 1;
    revokeObjectUrl();
    optimizedFileRef.current = null;
    setPreviewUrl(url);
    setUploadedUrl(url);
    setError('');
    setProgress(0);
    setStatus(url ? 'uploaded' : 'idle');
  }, []);

  return {
    status,
    progress,
    previewUrl,
    uploadedUrl,
    error,
    isBusy: status === 'optimizing' || status === 'uploading',
    selectFile,
    retry,
    remove,
    reset,
  };
}
