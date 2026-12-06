import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { startKeepAlive } from './utils/keepAlive.js';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { DonationModalProvider } from './context/DonationModalContext.jsx';
import { PublicLayout } from './components/layout/PublicLayout.jsx';
import { AdminLayout } from './components/layout/AdminLayout.jsx';
import { ProtectedRoute } from './components/common/ProtectedRoute.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx').then((m) => ({ default: m.AboutPage })));
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage.jsx').then((m) => ({ default: m.ProjectsPage }))
);
const CoursesPage = lazy(() =>
  import('./pages/CoursesPage.jsx').then((m) => ({ default: m.CoursesPage }))
);
const CourseDetailPage = lazy(() =>
  import('./pages/CourseDetailPage.jsx').then((m) => ({ default: m.CourseDetailPage }))
);
const YogaClassesPage = lazy(() =>
  import('./pages/YogaClassesPage.jsx').then((m) => ({ default: m.YogaClassesPage }))
);
const ResearchPage = lazy(() =>
  import('./pages/ResearchPage.jsx').then((m) => ({ default: m.ResearchPage }))
);
const SiddhaCataloguePage = lazy(() =>
  import('./pages/SiddhaCataloguePage.jsx').then((m) => ({ default: m.SiddhaCataloguePage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage.jsx').then((m) => ({ default: m.GalleryPage }))
);
const GetInvolvedPage = lazy(() =>
  import('./pages/GetInvolvedPage.jsx').then((m) => ({ default: m.GetInvolvedPage }))
);
const DonatePage = lazy(() =>
  import('./pages/DonatePage.jsx').then((m) => ({ default: m.DonatePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage.jsx').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PolicyPages.jsx').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/PolicyPages.jsx').then((m) => ({ default: m.TermsPage }))
);
const DonationPolicyPage = lazy(() =>
  import('./pages/PolicyPages.jsx').then((m) => ({ default: m.DonationPolicyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/PolicyPages.jsx').then((m) => ({ default: m.NotFoundPage }))
);

// Admin Pages
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage.jsx').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage.jsx').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminCarouselPage = lazy(() =>
  import('./pages/admin/AdminCarouselPage.jsx').then((m) => ({ default: m.AdminCarouselPage }))
);
const AdminGalleryPage = lazy(() =>
  import('./pages/admin/AdminGalleryPage.jsx').then((m) => ({ default: m.AdminGalleryPage }))
);
const AdminYogaClassesPage = lazy(() =>
  import('./pages/admin/AdminYogaClassesPage.jsx').then((m) => ({
    default: m.AdminYogaClassesPage,
  }))
);
const AdminYogaRegistrationsPage = lazy(() =>
  import('./pages/admin/AdminYogaRegistrationsPage.jsx').then((m) => ({
    default: m.AdminYogaRegistrationsPage,
  }))
);
const AdminDonationsPage = lazy(() =>
  import('./pages/admin/AdminDonationsPage.jsx').then((m) => ({ default: m.AdminDonationsPage }))
);
const AdminDonationSettingsPage = lazy(() =>
  import('./pages/admin/AdminDonationSettingsPage.jsx').then((m) => ({
    default: m.AdminDonationSettingsPage,
  }))
);
const AdminUpcomingProgramsPage = lazy(() =>
  import('./pages/admin/AdminUpcomingProgramsPage.jsx').then((m) => ({
    default: m.AdminUpcomingProgramsPage,
  }))
);

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted">
      Loading...
    </div>
  );
}

export default function App() {
  useEffect(() => startKeepAlive(), []);

  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <DonationModalProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/courses" element={<CoursesPage />} />
                  <Route path="/courses/:slug" element={<CourseDetailPage />} />
                  <Route path="/yoga-classes" element={<YogaClassesPage />} />
                  <Route path="/research" element={<ResearchPage />} />
                  <Route path="/siddha-catalogue" element={<SiddhaCataloguePage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/get-involved" element={<GetInvolvedPage />} />
                  <Route path="/donate" element={<DonatePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-and-conditions" element={<TermsPage />} />
                  <Route path="/donation-policy" element={<DonationPolicyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>

                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<AdminDashboardPage />} />
                  <Route path="carousel" element={<AdminCarouselPage />} />
                  <Route path="upcoming-programs" element={<AdminUpcomingProgramsPage />} />
                  <Route path="gallery" element={<AdminGalleryPage />} />
                  <Route path="yoga-classes" element={<AdminYogaClassesPage />} />
                  <Route path="yoga-registrations" element={<AdminYogaRegistrationsPage />} />
                  <Route path="donations" element={<AdminDonationsPage />} />
                  <Route path="donation-settings" element={<AdminDonationSettingsPage />} />
                </Route>
              </Routes>
            </Suspense>
          </DonationModalProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

