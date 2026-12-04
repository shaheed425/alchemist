/**
 * Reusable dynamic Traditional Siddha Medicine Label.
 * Renders the blank branded label template with each preparation's actual name
 * centered inside the central dark forest-green panel.
 * Displays verified Malayalam prominently when available, with exact English below;
 * until Malayalam names are verified, displays the exact English preparation name.
 */
export function SiddhaMedicineLabel({
  medicineNameMl = '',
  medicineNameEn = '',
  category = '',
  medicineId = '',
  serialNo = '',
}) {
  const mlText = (medicineNameMl || '').trim();
  const enText = (medicineNameEn || '').trim();
  const hasMl = Boolean(mlText);

  const primaryLen = (mlText || enText).length;
  const mlSizeClass =
    primaryLen > 24
      ? 'text-xs sm:text-[13px] md:text-sm leading-tight'
      : primaryLen > 16
        ? 'text-sm sm:text-[15px] md:text-base leading-tight'
        : 'text-base sm:text-lg leading-tight';

  const enSubSizeClass =
    enText.length > 26
      ? 'text-[8px] sm:text-[9px] leading-tight'
      : 'text-[9px] sm:text-[10px] leading-tight';

  const enOnlySizeClass =
    enText.length > 28
      ? 'text-[10px] sm:text-[11px] md:text-xs leading-snug'
      : enText.length > 18
        ? 'text-xs sm:text-[13px] md:text-sm leading-snug'
        : 'text-sm sm:text-[15px] md:text-base leading-snug';

  return (
    <div
      className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-[#FDF8E4]"
      data-medicine-id={medicineId}
      data-category={category}
    >
      <img
        src="/assets/images/siddha-label-template.webp"
        alt={enText || mlText || `Traditional Siddha Preparation ${serialNo}`}
        className="h-full w-full select-none object-contain"
        loading="lazy"
      />

      {/* Dynamic preparation name centered inside the central dark forest-green panel */}
      <div className="absolute inset-x-[23.5%] top-[47%] bottom-[36%] flex flex-col items-center justify-center px-1.5 text-center">
        {hasMl ? (
          <>
            <span
              lang="ml"
              style={{ fontFamily: "'Noto Sans Malayalam', sans-serif" }}
              className={`break-words font-bold text-[#FBF5DF] drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)] ${mlSizeClass}`}
            >
              {mlText}
            </span>
            {enText && (
              <span
                className={`mt-0.5 break-words font-serif font-semibold uppercase tracking-[0.12em] text-[#EFE2B8] ${enSubSizeClass}`}
              >
                {enText}
              </span>
            )}
          </>
        ) : (
          <span
            className={`break-words font-serif font-bold uppercase tracking-[0.07em] text-[#FBF5DF] drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)] ${enOnlySizeClass}`}
          >
            {enText || `Siddha Preparation #${serialNo}`}
          </span>
        )}
      </div>
    </div>
  );
}
