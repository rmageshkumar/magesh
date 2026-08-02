import { useState, useEffect } from "react";
// import logo from "../assets/logo.png";
import Logo from "./Logo";
import { NAVIGATION_LINKS } from "../constants";
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Scroll spy: highlight active nav link
  useEffect(() => {
    const sectionIds = NAVIGATION_LINKS.map((link) =>
      link.href.replace("#", ""),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = -85;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset + offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };
  return (
    <div>
      <nav className="fixed left-0 right-0 top-4 z-50">
        {/* Desktop menu */}
        <div className="mx-auto hidden max-w-2xl items-center justify-center rounded-lg border border-stone-50/30 bg-black/20 py-3 backdrop-blur-lg lg:flex">
          <div className="flex items-center justify-between gap-6">
            <div>
              <a href="/" aria-label="Magesh R - Home">
                <Logo width={36} className="h-9 w-9" aria-hidden="true" />
              </a>
            </div>
            <div>
              <ul className="flex items-center gap-4">
                {NAVIGATION_LINKS.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      className={`text-sm transition-colors ${activeSection === item.href.replace("#", "") ? "text-yellow-400" : "hover:text-yellow-400"}`}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                {/* <li>
                  <a
                    href="#about"
                    className="text-white hover:text-gray-300"
                    onClick={(e) => handleLinkClick(e, "#about")}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="text-white hover:text-gray-300"
                    onClick={(e) => handleLinkClick(e, "#skills")}
                  >
                    Skills
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="text-white hover:text-gray-300"
                    onClick={(e) => handleLinkClick(e, "#projects")}
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-white hover:text-gray-300"
                    onClick={(e) => handleLinkClick(e, "#contact")}
                  >
                    Contact
                  </a>
                </li> */}
              </ul>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        <div className="mx-4 rounded-lg bg-black/50 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between px-2 py-2">
            <div>
              <a href="/" aria-label="Magesh R - Home">
                <Logo width={32} className="h-8 w-8" aria-hidden="true" />
              </a>
            </div>
            <div className="flex items-center">
              <button
                className="focus:outline-none lg:hidden"
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <FaTimes className="h-6 w-5" />
                ) : (
                  <FaBars className="h-6 w-5" />
                )}
              </button>
            </div>
          </div>
          {isMobileMenuOpen && (
            <ul className="flex flex-col gap-3 border-t border-gray-700/50 px-4 py-3">
              {NAVIGATION_LINKS.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className={`block w-full text-lg transition-colors ${activeSection === item.href.replace("#", "") ? "text-yellow-400" : ""}`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
