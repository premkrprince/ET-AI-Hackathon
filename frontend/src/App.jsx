import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider, useAppNavigation } from './contexts/NavigationContext';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import FeaturesSection from './sections/FeaturesSection';
import TechnologySection from './sections/TechnologySection';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardSection from './sections/DashboardSection';
import Login from './sections/Login';
// import Footer from './sections/Footer';

function AppContent() {
  const { currentRoute } = useAppNavigation();

  // Route 1: Standalone Authentication Route
  if (currentRoute === 'login') {
    return <Login />;
  }

  // Route 2: Protected Enterprise Operations Command Center Route
  if (currentRoute === 'dashboard') {
    return (
      <DashboardLayout>
        <DashboardSection />
      </DashboardLayout>
    );
  }

  // Route 3: Default Public Landing Presentation Route
  return (
    <div className="relative min-h-screen bg-[#050816] text-white selection:bg-[#00F5FF]/30 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <FeaturesSection />
        <TechnologySection />
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </AuthProvider>
  );
}
