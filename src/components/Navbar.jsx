import { NavLink, Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isBlogsActive = location.pathname.startsWith("/blogs");

  const navBase =
    "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br p-6 from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold">
              عدسة
            </span>
            <span className="text-white font-bold text-lg">Adasa</span>
          </Link>

          <ul className="hidden md:flex items-center gap-2 bg-[#161616] p-1.5 rounded-full border border-[#262626]">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `${navBase} ${
                    isActive
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                      : "text-neutral-400 hover:text-white"
                  }`
                }
              >
                الرئيسية
              </NavLink>
            </li>

            {/* Blogs */}
            <li>
              <Link
                to="/blogs"
                className={`${navBase} ${
                  isBlogsActive
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                المدونة
              </Link>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300
     ${
       isActive
         ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
         : "text-neutral-400 hover:text-white"
     }`
                }
              >
                من نحن
              </NavLink>
            </li>
          </ul>

          <Link
            to="/blogs"
            className="hidden md:inline-flex px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold"
          >
            ابدأ القراءة
          </Link>
        </nav>
      </div>
    </header>
  );
}
