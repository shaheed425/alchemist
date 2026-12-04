import { useEffect } from 'react';

export function Seo({
  title,
  description = 'Academy of Alchemists Foundation — Section 8 Not-for-Profit Foundation in Thrissur, Kerala.',
  noIndex = false,
  canonicalPath = '',
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Academy of Alchemists Foundation`
      : 'Academy of Alchemists Foundation';
    document.title = fullTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    let robots = document.querySelector('meta[name="robots"]');
    if (noIndex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.setAttribute('name', 'robots');
        document.head.appendChild(robots);
      }
      robots.setAttribute('content', 'noindex, nofollow');
    } else if (robots) {
      robots.setAttribute('content', 'index, follow');
    }

    if (canonicalPath) {
      const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', `${siteUrl}${canonicalPath}`);
    }
  }, [title, description, noIndex, canonicalPath]);

  return null;
}

