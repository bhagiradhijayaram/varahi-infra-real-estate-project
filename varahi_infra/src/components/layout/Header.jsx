import { useState, useEffect, useRef } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";
import ProjectsMenu from "./ProjectsMenu";
import { projects } from "../../pages/Projects/projectsData.js";

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showDesktopResources, setShowDesktopResources] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuRef = useRef(null);
  const desktopResourcesRef = useRef(null);
  const location = useLocation();

  // Detect scroll on Home page
  useEffect(() => {
    if (location.pathname === "/") {
      const handleScroll = () => {
        if (window.scrollY > 50) setIsScrolled(true);
        else setIsScrolled(false);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true); // Always white background for other pages
    }
  }, [location.pathname]);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        desktopResourcesRef.current &&
        !desktopResourcesRef.current.contains(event.target)
      ) {
        setIsMobileOpen(false);
        setActiveMenu(null);
        setShowDesktopResources(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMobileMenu = () => setIsMobileOpen((prev) => !prev);
  const toggleMenu = (menuName) =>
    setActiveMenu((prev) => (prev === menuName ? null : menuName));
  const toggleDesktopResources = () => setShowDesktopResources((prev) => !prev);

  // Dynamic styles based on scroll + route
  const isHome = location.pathname === "/";
  const navbarBg = isHome
    ? isScrolled
      ? "bg-white shadow-md"
      : "bg-transparent"
    : "bg-white shadow-md";
  const textColor = isHome
    ? isScrolled
      ? "text-black"
      : "text-white"
    : "text-black";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${navbarBg}`}
    >
      <nav
        className={`w-full max-w-[1350px] mx-auto flex justify-between items-center px-4 py-2 relative ${textColor}`}
      >
        {/* Logo */}
        <Link to="/">
          <div className="flex items-center gap-1">
            <img
              src="https://res.cloudinary.com/dasvdkncm/image/upload/v1761106444/Varahi-Townships-Logo_page-0001-min-removebg-preview_itbahi.png"
              alt="Varahi Logo"
              className="h-14 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <ul className={`flex items-center gap-6 ${textColor}`}>
            <li className="cursor-pointer">
              <Link to="/">Home</Link>
            </li>
            <li className="cursor-pointer">
              <Link to="/about">About</Link>
            </li>
            <li className="cursor-pointer">
              <Link to="/gallery">Gallery</Link>
            </li>

            {/* Projects Dropdown (Desktop) */}
            <li
              className="flex items-center gap-1 cursor-pointer hover:text-[]"
              onClick={toggleDesktopResources}
              ref={desktopResourcesRef}
            >
              Projects
              <MdKeyboardArrowDown
                size={22}
                className={`transition-transform ${
                  showDesktopResources ? "rotate-180" : ""
                }`}
              />
              {showDesktopResources && (
                <>
                  <ProjectsMenu projectsMenu={projects} />
                </>
              )}
            </li>
          </ul>

          <div className="flex items-center gap-3">
            <button
              className={`border px-3 py-1 rounded transition ${
                isHome && !isScrolled
                  ? "border-white text-white hover:bg-white hover:text-black"
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
            >
              <Link to="/contact">Contact</Link>
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu}>
            {isMobileOpen ? (
              <HiX
                size={28}
                color={isHome && !isScrolled ? "white" : "black"}
              />
            ) : (
              <HiMenu
                size={28}
                color={isHome && !isScrolled ? "white" : "black"}
              />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className={`md:hidden fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-500 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link to="/" onClick={() => setIsMobileOpen(false)}>
          <div className="my-5 px-4">
            <img
              src="https://res.cloudinary.com/dasvdkncm/image/upload/v1761106444/Varahi-Townships-Logo_page-0001-min-removebg-preview_itbahi.png"
              alt="Varahi Logo"
              className="h-14 w-auto object-contain"
            />
          </div>
        </Link>

        <ul className="flex flex-col text-lg font-medium text-black">
          <li className="px-4 py-3 hover:text-[#EDDC88]">
            <Link to="/" onClick={() => setIsMobileOpen(false)}>
              Home
            </Link>
          </li>
          <li className="px-4 py-3 hover:text-[#EDDC88]">
            <Link to="/about" onClick={() => setIsMobileOpen(false)}>
              About
            </Link>
          </li>
          <li className="px-4 py-3 hover:text-[#EDDC88]">
            <Link to="/gallery" onClick={() => setIsMobileOpen(false)}>
              Gallery
            </Link>
          </li>

          {/* Projects Menu (Mobile) */}
          <li className="px-4 py-3">
            <button
              className="w-full flex justify-between items-center hover:text-[#EDDC88]"
              onClick={() => toggleMenu("projects")}
            >
              Projects
              <MdKeyboardArrowDown
                size={18}
                className={`transition-transform ${
                  activeMenu === "projects" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeMenu === "projects" && (
              <div className="mt-2 space-y-2">
                {projects.map((project, i) => (
                  <div key={i}>
                    <Link
                      to={`/projects/${project.id}`}
                      onClick={() => setIsMobileOpen(false)}
                      className="block px-6 py-2 text-gray-700 hover:text-[#EDDC88]"
                    >
                      {project.title}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </li>
        </ul>

        <div className="flex flex-col gap-3 p-4">
          <button className="border border-gray-400 px-4 py-2 rounded bg-white hover:bg-gray-100 transition">
            <Link to="/contact" onClick={() => setIsMobileOpen(false)}>
              Contact
            </Link>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
