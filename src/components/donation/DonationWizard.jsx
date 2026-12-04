import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { useDonationModal } from '../../context/DonationModalContext.jsx';
import { publicApi } from '../../api/publicApi.js';
import { FOUNDATION } from '../../data/foundation.js';

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
const MOBILE_REGEX = /^(\+91[\-\s]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUGGESTED_AMOUNTS = [500, 1000, 2500, 5000, 10000];
const PURPOSES = [
  'General Foundation Support',
  'Community Wellness Initiatives',
  'Medicinal Plant & Agroforestry Projects',
  'Education & Research',
  'Proposed Campus Development',
];

function maskPanDisplay(pan) {
  const p = String(pan || '').trim().toUpperCase();
  if (p.length !== 10) return '**********';
  return `XXXXX${p.slice(5, 9)}${p.slice(9)}`;
}

export function DonationWizard() {
  const { isOpen, initialPurpose, closeDonationModal } = useDonationModal();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    panNumber: '',
    amount: 1000,
    customAmount: '',
    purpose: initialPurpose || 'General Foundation Support',
    consent: false,
  });

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Backend-created donation state
  const [donationRef, setDonationRef] = useState('');
  const [sessionToken, setSessionToken] = useState('');
  const [paymentConfig, setPaymentConfig] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(false);

  // Step 8 state
  const [utrNumber, setUtrNumber] = useState('');
  const [screenshotFile, setScreenshotFile] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        purpose: initialPurpose || prev.purpose,
      }));
    }
  }, [isOpen, initialPurpose]);

  if (!isOpen) return null;

  const effectiveAmount = formData.customAmount
    ? Number(formData.customAmount)
    : Number(formData.amount);

  const resetAndClose = () => {
    setStep(1);
    setError('');
    setDonationRef('');
    setSessionToken('');
    setPaymentConfig(null);
    setUtrNumber('');
    setScreenshotFile(null);
    setFormData({
      fullName: '',
      mobileNumber: '',
      email: '',
      panNumber: '',
      amount: 1000,
      customAmount: '',
      purpose: 'General Foundation Support',
      consent: false,
    });
    closeDonationModal();
  };

  const validateCurrentStep = () => {
    setError('');
    if (step === 1) {
      if (formData.fullName.trim().length < 2) {
        setError('Please enter your full name.');
        return false;
      }
    } else if (step === 2) {
      if (!MOBILE_REGEX.test(formData.mobileNumber.trim())) {
        setError('Please enter a valid 10-digit Indian mobile number (with or without +91).');
        return false;
      }
    } else if (step === 3) {
      if (!EMAIL_REGEX.test(formData.email.trim())) {
        setError('Please enter a valid email address.');
        return false;
      }
    } else if (step === 4) {
      const normalizedPan = formData.panNumber.trim().toUpperCase();
      if (!PAN_REGEX.test(normalizedPan)) {
        setError('Please enter a valid PAN format (e.g., ABCDE1234F).');
        return false;
      }
    } else if (step === 5) {
      if (!effectiveAmount || Number.isNaN(effectiveAmount) || effectiveAmount <= 0) {
        setError('Please select or enter a donation amount greater than zero.');
        return false;
      }
    } else if (step === 6) {
      if (!formData.consent) {
        setError('Please confirm your consent to proceed.');
        return false;
      }
    }
    return true;
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) return;

    if (step === 6) {
      setSubmitting(true);
      setError('');
      try {
        const res = await publicApi.createDonation({
          fullName: formData.fullName.trim(),
          mobileNumber: formData.mobileNumber.trim(),
          email: formData.email.trim(),
          panNumber: formData.panNumber.trim().toUpperCase(),
          amount: effectiveAmount,
          purpose: formData.purpose,
          consent: true,
        });
        setDonationRef(res.donationReference);
        setSessionToken(res.sessionToken);
        setStep(7);

        // Fetch active QR payment config using scoped session token
        setLoadingConfig(true);
        try {
          const cfg = await publicApi.getDonationPaymentConfig(
            res.donationReference,
            res.sessionToken
          );
          setPaymentConfig(cfg);
        } finally {
          setLoadingConfig(false);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to create donation record. Please try again.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setStep((s) => Math.min(9, s + 1));
  };

  const handleSubmitPaymentDetails = async (e) => {
    e.preventDefault();
    setError('');
    if (utrNumber.trim().length < 6) {
      setError('Please enter a valid UPI Transaction Reference / UTR number.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('utrNumber', utrNumber.trim());
      if (screenshotFile) {
        fd.append('screenshot', screenshotFile);
      }
      await publicApi.submitDonationPaymentDetails(donationRef, sessionToken, fd);
      setStep(9);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not submit payment details. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = Math.round((step / 9) * 100);
  const upiQuery =
    paymentConfig?.available && paymentConfig?.upiId
      ? `pa=${encodeURIComponent(paymentConfig.upiId)}&pn=${encodeURIComponent(
          paymentConfig.accountHolderName || FOUNDATION.name
        )}&am=${encodeURIComponent(effectiveAmount)}&cu=INR&tn=${encodeURIComponent(
          `Donation ${donationRef}`
        )}`
      : '';
  const upiDeepLink = upiQuery ? `upi://pay?${upiQuery}` : '';
  const isAndroid =
    typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent || '');
  const gpayDeepLink = upiQuery
    ? isAndroid
      ? `intent://pay?${upiQuery}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end`
      : `tez://upi/pay?${upiQuery}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Donation Form"
    >
      <div className="flex h-full w-full flex-col bg-white sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-xl sm:border sm:border-forest/15 sm:shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-leaf">
              Step {String(step).padStart(2, '0')} of 09
            </span>
            <h2 className="font-serif text-lg font-semibold text-forest">
              Support Academy of Alchemists Foundation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-md p-2 text-muted hover:bg-ivory hover:text-ink"
            aria-label="Close donation wizard"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-ivory">
          <div
            className="h-full bg-gold transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Body */}
        <div
          className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
          onKeyDown={(e) => {
            if (
              e.key === 'Enter' &&
              !e.shiftKey &&
              step <= 6 &&
              !submitting &&
              e.target?.tagName !== 'TEXTAREA' &&
              e.target?.tagName !== 'BUTTON'
            ) {
              e.preventDefault();
              handleNext();
            }
          }}
        >
          {error && (
            <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <label htmlFor="donor-full-name" className="block font-serif text-2xl font-semibold text-forest">
                What is your full name?
              </label>
              <input
                id="donor-full-name"
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Enter your full legal name"
                className="w-full rounded-md border border-forest/25 px-4 py-3 text-base focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                autoFocus
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <label htmlFor="donor-mobile" className="block font-serif text-2xl font-semibold text-forest">
                What is your WhatsApp mobile number?
              </label>
              <input
                id="donor-mobile"
                type="tel"
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                placeholder="+91 98765 43210 (WhatsApp)"
                className="w-full rounded-md border border-forest/25 px-4 py-3 text-base focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                autoFocus
              />
              <p className="text-xs text-muted">
                Please provide an active WhatsApp number (+91 supported) for donation acknowledgement.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <label htmlFor="donor-email" className="block font-serif text-2xl font-semibold text-forest">
                What is your email address?
              </label>
              <input
                id="donor-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                className="w-full rounded-md border border-forest/25 px-4 py-3 text-base focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                autoFocus
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <label htmlFor="donor-pan" className="block font-serif text-2xl font-semibold text-forest">
                Please enter your PAN card number.
              </label>
              <input
                id="donor-pan"
                type="text"
                maxLength={10}
                value={formData.panNumber}
                onChange={(e) =>
                  setFormData({ ...formData, panNumber: e.target.value.toUpperCase() })
                }
                placeholder="ABCDE1234F"
                className="w-full rounded-md border border-forest/25 px-4 py-3 text-base uppercase tracking-wider focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                autoFocus
              />
              <div className="rounded-md bg-ivory p-3.5 text-xs leading-relaxed text-muted">
                <strong className="text-forest">Why we collect PAN:</strong> PAN details are
                collected for statutory charitable accounting and donor compliance records. Your PAN
                is encrypted at rest and never stored in browser storage. Standard format validation
                checks the pattern only and does not independently verify identity.
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-forest">
                How much would you like to contribute?
              </h3>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {SUGGESTED_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setFormData({ ...formData, amount: amt, customAmount: '' })}
                    className={`rounded-md border px-3 py-2.5 text-sm font-semibold transition-colors ${
                      !formData.customAmount && formData.amount === amt
                        ? 'border-forest bg-forest text-white'
                        : 'border-forest/20 bg-ivory text-forest hover:border-forest'
                    }`}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
                <div className="col-span-2 sm:col-span-1">
                  <input
                    type="number"
                    min="1"
                    placeholder="Custom ₹"
                    value={formData.customAmount}
                    onChange={(e) =>
                      setFormData({ ...formData, customAmount: e.target.value })
                    }
                    className="w-full rounded-md border border-forest/25 px-3 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-muted">
                  Donation Purpose (Optional)
                </label>
                <select
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-forest/25 px-3 py-2.5 text-sm focus:border-forest focus:outline-none"
                >
                  {PURPOSES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-forest">
                Review & Consent
              </h3>
              <div className="divide-y divide-forest/10 rounded-lg border border-forest/15 bg-ivory/60 text-sm">
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-muted">Full Name</span>
                  <span className="font-medium text-ink">{formData.fullName}</span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-muted">Mobile</span>
                  <span className="font-medium text-ink">{formData.mobileNumber}</span>
                </div>
                <div className="flex justify-between gap-3 px-4 py-2.5">
                  <span className="shrink-0 text-muted">Email</span>
                  <span className="break-all text-right font-medium text-ink">{formData.email}</span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-muted">PAN (Masked)</span>
                  <span className="font-mono font-medium text-ink">
                    {maskPanDisplay(formData.panNumber)}
                  </span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-muted">Amount</span>
                  <span className="font-semibold text-forest">
                    ₹{effectiveAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-muted">Purpose</span>
                  <span className="font-medium text-ink">{formData.purpose}</span>
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-md border border-forest/15 p-3.5 text-xs leading-relaxed text-ink/85">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded border-forest/30 text-forest focus:ring-forest"
                />
                <span>
                  I confirm that the above details are accurate and consent to Academy of Alchemists
                  Foundation processing my personal and PAN information for charitable donation
                  records and verification.
                </span>
              </label>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-semibold text-forest">UPI QR Payment</h3>
                <span className="rounded bg-ivory px-2.5 py-1 font-mono text-xs font-semibold text-forest">
                  {donationRef}
                </span>
              </div>

              {loadingConfig ? (
                <div className="py-12 text-center text-sm text-muted">
                  Loading verified Foundation QR details...
                </div>
              ) : !paymentConfig?.available ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                  {paymentConfig?.message ||
                    'Payment QR is currently unavailable. Please contact the Foundation directly.'}
                </div>
              ) : (
                <div className="space-y-4 text-center">
                  <div className="mx-auto inline-block rounded-xl border border-forest/15 bg-white p-4 shadow-sm">
                    <img
                      src={paymentConfig.qrImageUrl}
                      alt="Foundation UPI QR Code"
                      className="mx-auto h-56 w-56 object-contain"
                    />
                  </div>

                  <div className="space-y-1 text-sm">
                    <div className="font-semibold text-forest">
                      {paymentConfig.accountHolderName}
                    </div>
                    {paymentConfig.upiId && (
                      <div className="font-mono text-xs text-muted">
                        UPI ID: {paymentConfig.upiId}
                      </div>
                    )}
                    <div className="text-base font-bold text-forest">
                      Amount: ₹{effectiveAmount.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <p className="rounded-md bg-ivory p-3 text-xs leading-relaxed text-muted">
                    {paymentConfig.paymentInstructions}
                  </p>

                  <div className="flex flex-wrap justify-center gap-3">
                    {gpayDeepLink && (
                      <a href={gpayDeepLink} className="btn-gold">
                        <ExternalLink className="h-4 w-4" />
                        Open GPay
                      </a>
                    )}
                    {upiDeepLink && (
                      <a href={upiDeepLink} className="btn-outline">
                        <ExternalLink className="h-4 w-4" />
                        Open UPI App
                      </a>
                    )}
                    <a
                      href={paymentConfig.qrImageUrl}
                      download={`AAF-UPI-QR-${donationRef}.png`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <Download className="h-4 w-4" />
                      Save QR Image
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 8 && (
            <form id="payment-confirm-form" onSubmit={handleSubmitPaymentDetails} className="space-y-5">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Payment Confirmation
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Reference: <strong className="text-forest">{donationRef}</strong> • Amount:{' '}
                  <strong className="text-forest">₹{effectiveAmount.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <div>
                <label htmlFor="utr-input" className="block text-sm font-medium text-ink">
                  UPI Transaction Reference / UTR Number *
                </label>
                <input
                  id="utr-input"
                  type="text"
                  required
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="Enter 12-digit UTR or Transaction Reference"
                  className="mt-1.5 w-full rounded-md border border-forest/25 px-4 py-2.5 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink">
                  Payment Screenshot (Optional)
                </label>
                <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-forest/30 bg-ivory/50 px-4 py-4 text-sm text-muted hover:border-forest">
                  <Upload className="h-4 w-4 text-forest" />
                  <span>
                    {screenshotFile ? screenshotFile.name : 'Upload JPG, PNG or WebP (max 5 MB)'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <div className="flex items-start gap-2 rounded-md bg-ivory p-3 text-xs text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>
                  Your submission will be marked as <strong>Submitted for Verification</strong> until
                  the Foundation verifies the transaction against its bank statement.
                </span>
              </div>
            </form>
          )}

          {step === 9 && (
            <div className="space-y-5 py-4 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-leaf" />
              <h3 className="font-serif text-2xl font-semibold text-forest">
                Thank you for supporting our mission.
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Your donation details have been received and are awaiting verification by the
                Foundation.
              </p>

              <div className="mx-auto max-w-xs rounded-lg border border-forest/15 bg-ivory p-4 text-sm">
                <div className="text-xs text-muted">Donation Reference</div>
                <div className="mt-0.5 font-mono font-semibold text-forest">{donationRef}</div>
                <div className="mt-3 text-xs text-muted">Submitted Amount</div>
                <div className="mt-0.5 text-lg font-bold text-forest">
                  ₹{effectiveAmount.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    navigate('/');
                  }}
                  className="btn-primary"
                >
                  Return to Homepage
                </button>
                <a
                  href={FOUNDATION.whatsappUrl(
                    `Hello Academy of Alchemists Foundation, I have submitted a donation with Reference ID: ${donationRef} for ₹${effectiveAmount}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contact on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        {step < 9 && (
          <div className="flex items-center justify-between border-t border-forest/10 px-5 py-4">
            {step > 1 && step !== 7 && step !== 8 ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((s) => s - 1);
                }}
                className="btn-outline"
                disabled={submitting}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
            ) : step === 8 ? (
              <button
                type="button"
                onClick={() => setStep(7)}
                className="btn-outline"
                disabled={submitting}
              >
                <ArrowLeft className="h-4 w-4" />
                Back to QR
              </button>
            ) : (
              <div />
            )}

            {step <= 6 && (
              <button
                type="button"
                onClick={handleNext}
                disabled={submitting}
                className="btn-primary"
              >
                {submitting
                  ? 'Creating Record...'
                  : step === 6
                    ? 'Proceed to Payment'
                    : 'Continue'}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {step === 7 && (
              <button
                type="button"
                onClick={() => setStep(8)}
                disabled={!paymentConfig?.available}
                className="btn-gold"
              >
                I Have Completed Payment
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {step === 8 && (
              <button
                type="submit"
                form="payment-confirm-form"
                disabled={submitting}
                className="btn-gold"
              >
                {submitting ? 'Submitting...' : 'I Have Paid / Submit Payment Details'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

