import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo.jsx';
import { POLICIES } from '../data/policies.js';

function PolicyTemplate({ policyKey, canonicalPath }) {
  const policy = POLICIES[policyKey];
  return (
    <>
      <Seo title={policy.title} canonicalPath={canonicalPath} />
      <section className="border-b border-forest/10 bg-forest py-12 text-white">
        <div className="container-editorial max-w-4xl">
          <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{policy.title}</h1>
          <p className="mt-2 text-xs text-gold">{policy.lastUpdated}</p>
        </div>
      </section>
      <section className="bg-white py-12 sm:py-16">
        <div className="container-editorial max-w-4xl space-y-8">
          {policy.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-serif text-2xl font-semibold text-forest">{s.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return <PolicyTemplate policyKey="privacy" canonicalPath="/privacy-policy" />;
}

export function TermsPage() {
  return <PolicyTemplate policyKey="terms" canonicalPath="/terms-and-conditions" />;
}

export function DonationPolicyPage() {
  return <PolicyTemplate policyKey="donation" canonicalPath="/donation-policy" />;
}

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" noIndex />
      <div className="container-editorial py-24 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-leaf">404</span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-forest">Page Not Found</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Return to Homepage
        </Link>
      </div>
    </>
  );
}

