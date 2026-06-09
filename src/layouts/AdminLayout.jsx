import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";

function AdminLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-white to-yellow-50">

      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-yellow-200/20 blur-3xl"></div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-yellow-100/20 blur-3xl"></div>

      {/* Header */}
      <Header />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-[1700px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;