function InnerHeroArt({ variant = 'about' }) {
  const configs = {
    about: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '35%',
      shape: (
        <g opacity="0.24" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          {/* Traditional Kerala heritage gable roofline & courtyard arches */}
          <path d="M520 340 L760 170 L1000 340" strokeWidth="2.5" />
          <path d="M570 340 L760 205 L950 340" />
          <rect x="610" y="340" width="300" height="120" rx="4" />
          <line x1="680" y1="340" x2="680" y2="460" />
          <line x1="760" y1="340" x2="760" y2="460" />
          <line x1="840" y1="340" x2="840" y2="460" />
          <circle cx="760" cy="265" r="24" />
        </g>
      ),
    },
    projects: {
      accent: '#7E9C63',
      glowX: '80%',
      glowY: '40%',
      shape: (
        <g opacity="0.26" stroke="#A6C48A" strokeWidth="1.5" fill="none">
          {/* Agroforestry & medicinal canopy */}
          <circle cx="820" cy="240" r="110" />
          <circle cx="700" cy="290" r="85" />
          <circle cx="920" cy="300" r="75" />
          <path d="M820 460 L820 210 M820 280 L765 235 M820 260 L875 215" strokeWidth="2" />
          <path d="M700 460 L700 265" strokeWidth="1.8" />
        </g>
      ),
    },
    courses: {
      accent: '#E5BC46',
      glowX: '76%',
      glowY: '45%',
      shape: (
        <g opacity="0.24" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          {/* Traditional manuscripts & open book */}
          <path d="M620 220 Q710 195 790 230 L790 385 Q710 355 620 375 Z" />
          <path d="M960 220 Q870 195 790 230 L790 385 Q870 355 960 375 Z" />
          <line x1="650" y1="260" x2="760" y2="270" />
          <line x1="650" y1="295" x2="760" y2="305" />
          <line x1="820" y1="270" x2="930" y2="260" />
          <line x1="820" y1="305" x2="930" y2="295" />
        </g>
      ),
    },
    yoga: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '30%',
      shape: (
        <g opacity="0.28" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          {/* Sunrise & lotus mandala */}
          <circle cx="800" cy="210" r="55" />
          <circle cx="800" cy="210" r="95" strokeDasharray="4 6" />
          <path d="M460 380 Q650 280 840 360 T1120 340" strokeWidth="2" />
          <path d="M520 420 Q720 320 940 400" />
        </g>
      ),
    },
    research: {
      accent: '#E5BC46',
      glowX: '75%',
      glowY: '42%',
      shape: (
        <g opacity="0.24" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          {/* Botanical documentation & geometry */}
          <circle cx="800" cy="250" r="120" strokeDasharray="3 5" />
          <polygon points="800,150 886,300 714,300" />
          <polygon points="800,350 714,200 886,200" />
          <circle cx="800" cy="250" r="26" />
        </g>
      ),
    },
    siddha: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '42%',
      shape: (
        <g opacity="0.26" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          {/* Traditional mortar, herbs & vessels */}
          <path d="M700 280 C700 355, 860 355, 860 280 Z" strokeWidth="2" />
          <line x1="805" y1="280" x2="855" y2="195" strokeWidth="4" strokeLinecap="round" />
          <rect x="900" y="220" width="38" height="110" rx="6" />
          <rect x="955" y="195" width="44" height="135" rx="6" />
        </g>
      ),
    },
    gallery: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '40%',
      shape: (
        <g opacity="0.24" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          <rect x="620" y="170" width="170" height="130" rx="8" />
          <rect x="810" y="210" width="160" height="140" rx="8" />
          <circle cx="670" cy="215" r="16" />
          <path d="M620 275 L675 235 L725 270 L790 225" />
        </g>
      ),
    },
    involved: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '40%',
      shape: (
        <g opacity="0.25" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          <circle cx="750" cy="240" r="70" />
          <circle cx="840" cy="240" r="70" />
          <circle cx="795" cy="300" r="70" />
        </g>
      ),
    },
    donate: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '38%',
      shape: (
        <g opacity="0.26" stroke="#E5BC46" strokeWidth="1.6" fill="none">
          <path d="M795 340 C795 340, 685 265, 685 195 C685 158, 720 135, 755 135 C777 135, 790 148, 795 162 C800 148, 813 135, 835 135 C870 135, 905 158, 905 195 C905 265, 795 340, 795 340 Z" />
          <circle cx="795" cy="235" r="125" strokeDasharray="4 6" />
        </g>
      ),
    },
    contact: {
      accent: '#E5BC46',
      glowX: '78%',
      glowY: '42%',
      shape: (
        <g opacity="0.24" stroke="#E5BC46" strokeWidth="1.5" fill="none">
          <path d="M650 320 L795 200 L940 320" strokeWidth="2" />
          <rect x="685" y="320" width="220" height="100" rx="4" />
          <circle cx="795" cy="145" r="22" />
          <path d="M795 167 L795 190" />
        </g>
      ),
    },
  };

  const cfg = configs[variant] || configs.about;
  const gradId = `heroGlow-${variant}`;

  return (
    <svg
      viewBox="0 0 1200 450"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx={cfg.glowX} cy={cfg.glowY} r="55%">
          <stop offset="0%" stopColor={cfg.accent} stopOpacity="0.22" />
          <stop offset="45%" stopColor="#265947" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0E261E" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="1200" height="450" fill={`url(#${gradId})`} />
      {cfg.shape}
    </svg>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  icon: Icon,
  variant = 'about',
  desktopImageSrc,
  mobileImageSrc,
  imagePosition = 'object-right',
  overlayStyle,
  contentMaxWidthClass = 'max-w-2xl',
  children,
}) {
  return (
    <section className="relative flex min-h-[320px] items-center overflow-hidden border-b border-forest/15 bg-forest-dark py-12 text-white sm:min-h-[380px] lg:min-h-[430px] lg:py-16">
      {/* Unique page-themed atmospheric visual backdrop */}
      <InnerHeroArt variant={variant} />

      {/* Photographic layer if asset exists */}
      {desktopImageSrc && (
        <picture className="pointer-events-none absolute inset-0 h-full w-full">
          {mobileImageSrc && <source media="(max-width: 767px)" srcSet={mobileImageSrc} />}
          <img
            src={desktopImageSrc}
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className={`h-full w-full object-cover ${imagePosition}`}
          />
        </picture>
      )}

      {/* Directional forest-green overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={
          overlayStyle || {
            background:
              'linear-gradient(90deg, rgba(8, 35, 25, 0.92) 0%, rgba(8, 35, 25, 0.75) 35%, rgba(8, 35, 25, 0.35) 70%, rgba(8, 35, 25, 0.15) 100%)',
          }
        }
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10 w-full">
        <div className={contentMaxWidthClass}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {Icon && <Icon className="h-4 w-4 shrink-0" />}
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-sm leading-relaxed text-white/90 drop-shadow-sm sm:text-base lg:text-lg">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
