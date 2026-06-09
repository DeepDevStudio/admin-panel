import { NavLink } from "react-router-dom";

const navItems = [
  { name: "Dashboard", path: "/" },
  { name: "Bookings", path: "/bookings" },
  { name: "Leads", path: "/leads" },
  { name: "Masters", path: "/masters" },
  { name: "Users", path: "/users" },
  { name: "Reports", path: "/reports" },
  //   { name: "SEO", path: "/seo" },
  // { name: "Users", path: "/users" },
  { name: "Settings", path: "/settings" },
];

function Navigation() {
  return (
    // <nav className="sticky top-16 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
    // <nav className="sticky top-[72px] z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
    // <nav className="sticky top-[72px] z-40 border-b border-yellow-100 bg-white/80 backdrop-blur-xl">
    <nav className="sticky top-[72px] z-40 border-b border-yellow-100 bg-white/80 shadow-sm backdrop-blur-xl">
      {/* <div className="flex gap-3 overflow-x-auto scrollbar-hide whitespace-nowrap px-6 py-4"> */}
      <div className="flex gap-3 overflow-x-auto scrollbar-hide whitespace-nowrap px-6 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `group relative rounded-2xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${isActive
                ? "bg-gradient-to-r from-yellow-300 to-yellow-500 text-black shadow-[0_8px_25px_rgba(250,204,21,0.35)]"
                : "text-gray-600 hover:bg-white hover:text-black hover:shadow-md"
              }`
            }
          >
            {item.name}
            <span
              className="
      absolute
      bottom-1
      left-1/2
      h-0.5
      w-0
      -translate-x-1/2
      rounded-full
      bg-yellow-500
      transition-all
      duration-300
      group-hover:w-8
    "
            />
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;