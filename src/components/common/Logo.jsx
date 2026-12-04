export function Logo({ className = 'h-10 w-10', showText = true, lightText = false, singleLine = false }) {
  return (
    <div className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2.5">
      <img
        src="/logo.webp"
        alt="Academy of Alchemists Foundation Logo"
        className={`${className} w-auto shrink-0 rounded-md bg-black object-contain ring-1 ring-gold/40`}
      />
      {showText && (
        <div className={`min-w-0 leading-tight ${singleLine ? 'flex items-baseline gap-1 sm:gap-1.5' : ''}`}>
          <span
            className={`block whitespace-nowrap font-serif tracking-wide ${
              singleLine
                ? 'text-[8.5px] font-bold min-[360px]:text-[9.5px] min-[390px]:text-[10.5px] min-[430px]:text-[11.5px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[15.5px]'
                : 'text-[10px] font-semibold min-[360px]:text-[11px] min-[375px]:text-[12px] sm:text-[13.5px] lg:text-[15px] xl:text-lg'
            } ${lightText ? 'text-white' : 'text-forest'}`}
          >
            Academy of Alchemists
          </span>
          <span
            className={`block whitespace-nowrap ${
              singleLine
                ? 'font-serif text-[8.5px] font-bold tracking-wide min-[360px]:text-[9.5px] min-[390px]:text-[10.5px] min-[430px]:text-[11.5px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[15.5px]'
                : 'text-[7px] font-medium uppercase tracking-[0.14em] min-[360px]:text-[7.5px] sm:text-[9px] sm:tracking-[0.18em] lg:tracking-[0.2em]'
            } ${lightText ? (singleLine ? 'text-white' : 'text-[#FFD21F]') : 'text-leaf'}`}
          >
            Foundation
          </span>
        </div>
      )}
    </div>
  );
}

