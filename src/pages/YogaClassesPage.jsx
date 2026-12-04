import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Flower2, MapPin, MessageCircle, Users } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { publicApi } from '../api/publicApi.js';
import { FOUNDATION } from '../data/foundation.js';

const MOBILE_REGEX = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

export function YogaClassesPage() {
  const [searchParams] = useSearchParams();
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState(null);

  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    experienceLevel: 'Beginner',
    message: '',
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successReg, setSuccessReg] = useState(null);

  useEffect(() => {
    publicApi
      .getYogaClasses()
      .then((data) => {
        const list = data.classes || [];
        setClasses(list);
        const preselect = searchParams.get('register');
        if (preselect) {
          const found = list.find((c) => c.slug === preselect);
          if (found) setSelectedClass(found);
        }
      })
      .catch(() => setClasses([]))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!selectedClass) {
      setError('Please select a Yoga class first.');
      return;
    }
    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!MOBILE_REGEX.test(form.mobileNumber.trim())) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!form.consent) {
      setError('Please consent to process your registration details.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await publicApi.submitYogaRegistration({
        yogaClassId: selectedClass._id,
        fullName: form.fullName.trim(),
        mobileNumber: form.mobileNumber.trim(),
        email: form.email.trim(),
        experienceLevel: form.experienceLevel,
        message: form.message.trim(),
        consent: true,
      });
      setSuccessReg(res.registration);
      setForm({
        fullName: '',
        mobileNumber: '',
        email: '',
        experienceLevel: 'Beginner',
        message: '',
        consent: false,
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Yoga Classes"
        description="Join Basic and Advanced Yoga programmes with Academy of Alchemists Foundation—personalised learning, guided practice, and responsible progression."
        canonicalPath="/yoga-classes"
      />

      <PageHero
        eyebrow="Personalised Learning & Guided Practice"
        title="Yoga Classes"
        description="Basic and Advanced Yoga programmes designed for mindful alignment, breath awareness, and responsible progression."
        icon={Flower2}
        variant="yoga"
        desktopImageSrc="/heroes/yoga-hero.webp"
        mobileImageSrc="/heroes/yoga-hero-mobile.webp"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-editorial">
          <div className="mb-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-forest/15 bg-ivory p-6">
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Basic Yoga Programme
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Gentle foundational postures, joint mobility, breath awareness, and relaxation—ideal
                for beginners seeking safe, steady habits.
              </p>
            </div>
            <div className="rounded-lg border border-forest/15 bg-ivory p-6">
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Advanced Yoga Programme
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Deeper Asana refinement, structured Pranayama, and contemplative stillness for
                practitioners with consistent prior experience.
              </p>
            </div>
          </div>

          <h2 className="font-serif text-3xl font-semibold text-forest">Available Batches</h2>

          {loading ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-72 animate-pulse rounded-lg bg-ivory" />
              ))}
            </div>
          ) : classes.length === 0 ? (
            <div className="mt-6 rounded-lg border border-forest/15 bg-ivory p-8 text-center">
              <p className="font-serif text-xl font-semibold text-forest">
                No Active Batches Published Currently
              </p>
              <p className="mt-2 text-sm text-muted">
                Please contact us on WhatsApp to be notified when the next Basic or Advanced Yoga
                batch opens.
              </p>
              <a
                href={FOUNDATION.whatsappUrl('Hello, please notify me about upcoming Yoga classes.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-4"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {classes.map((cls) => {
                const isClosed = cls.registrationStatus === 'Closed';
                return (
                  <article
                    key={cls._id}
                    className={`flex flex-col justify-between rounded-lg border p-6 transition-all ${
                      selectedClass?._id === cls._id
                        ? 'border-forest bg-ivory ring-2 ring-forest/20'
                        : 'border-forest/15 bg-white'
                    }`}
                  >
                    <div>
                      {cls.imageUrl && (
                        <img
                          src={cls.imageUrl}
                          alt={cls.title}
                          className="mb-4 h-44 w-full rounded object-cover"
                        />
                      )}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-forest px-2.5 py-0.5 font-medium text-white">
                          {cls.programmeLevel}
                        </span>
                        <span className="rounded-full border border-forest/20 px-2.5 py-0.5 text-forest">
                          {cls.classMode}
                        </span>
                        {isClosed && (
                          <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-medium text-red-800">
                            Closed
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-serif text-xl font-semibold text-forest">
                        {cls.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted">{cls.shortDescription}</p>

                      <dl className="mt-4 space-y-1.5 border-t border-forest/10 pt-3 text-xs text-ink/85">
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 text-leaf" />
                          <span>Instructor: {cls.instructorName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-leaf" />
                          <span>Starts: {new Date(cls.startDate).toLocaleDateString('en-IN')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-leaf" />
                          <span>
                            {cls.classTiming} ({cls.duration})
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-leaf" />
                          <span>{cls.locationOrPlatform}</span>
                        </div>
                      </dl>
                    </div>

                    <button
                      type="button"
                      disabled={isClosed}
                      onClick={() => {
                        setSelectedClass(cls);
                        setSuccessReg(null);
                        document
                          .getElementById('yoga-registration-form')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-primary mt-5 w-full disabled:cursor-not-allowed"
                    >
                      {isClosed ? 'Registrations Closed' : 'Select & Register'}
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {/* Registration Form */}
          <div
            id="yoga-registration-form"
            className="mx-auto mt-14 max-w-2xl rounded-xl border border-forest/15 bg-ivory p-6 sm:p-8"
          >
            <h2 className="font-serif text-2xl font-semibold text-forest">
              Yoga Class Registration
            </h2>

            {successReg ? (
              <div className="mt-6 space-y-4 rounded-lg border border-leaf/30 bg-white p-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-leaf" />
                <h3 className="font-serif text-xl font-semibold text-forest">
                  Registration Received
                </h3>
                <p className="text-sm text-muted">
                  Your registration for <strong>{successReg.classTitle}</strong> has been recorded
                  with status <strong>{successReg.registrationStatus}</strong>.
                </p>
                <a
                  href={FOUNDATION.whatsappUrl(
                    `Hello, I have registered for the Yoga class: ${successReg.classTitle}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <MessageCircle className="h-4 w-4" />
                  Follow Up on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
                {error && (
                  <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Selected Class *
                  </label>
                  <select
                    value={selectedClass?._id || ''}
                    onChange={(e) => {
                      const found = classes.find((c) => c._id === e.target.value);
                      setSelectedClass(found || null);
                    }}
                    required
                    className="mt-1.5 w-full rounded-md border border-forest/25 bg-white px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  >
                    <option value="">-- Choose an open Yoga batch --</option>
                    {classes
                      .filter((c) => c.registrationStatus === 'Open')
                      .map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.title} ({c.programmeLevel} • {c.classMode})
                        </option>
                      ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-forest/25 bg-white px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      WhatsApp Number (+91) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Active WhatsApp number"
                      value={form.mobileNumber}
                      onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-forest/25 bg-white px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-forest/25 bg-white px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Experience Level *
                    </label>
                    <select
                      value={form.experienceLevel}
                      onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-forest/25 bg-white px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-forest/25 bg-white px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-ink/85">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-forest/30 text-forest"
                  />
                  <span>
                    I consent to Academy of Alchemists Foundation processing my registration details
                    for class coordination and communication.
                  </span>
                </label>

                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  {submitting ? 'Submitting Registration...' : 'Submit Registration'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

