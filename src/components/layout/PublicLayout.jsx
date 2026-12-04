import { Outlet } from 'react-router-dom';
import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { FloatingWhatsApp } from './FloatingWhatsApp.jsx';
import { DonationWizard } from '../donation/DonationWizard.jsx';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <DonationWizard />
    </div>
  );
}

