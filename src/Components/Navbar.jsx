import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NAVIGATION_LINKS } from "../constants";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const toggleMobileMenu = () => setIsMobileMenuOpen((open) => !open);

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

  useEffect(() => {
    const scrollToHash = () => {
      if (window.location.pathname !== "/" || !window.location.hash) return;

      const targetElement = document.getElementById(
        window.location.hash.slice(1),
      );
      if (!targetElement) return;

      window.scrollTo({
        top:
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          85,
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  const handleLinkClick = (e, href) => {
    if (!href.startsWith("#")) return;

    const targetElement = document.querySelector(href);

    if (targetElement) {
      e.preventDefault();
      const offset = -85;
      const elementPosition = targetElement.getBoundingClientRect().top;
      window.scrollTo({
        top: elementPosition + window.pageYOffset + offset,
        behavior: "smooth",
      });
    }

    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 px-4">
      <div className="mx-auto max-w-5xl rounded-2xl border border-stone-50/20 bg-black/35 px-3 py-2 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between gap-6">
          <a href="/" aria-label="Technoread home" className="shrink-0">
            <Logo width={250} className="h-auto w-[220px] sm:w-[250px]" />
          </a>

          <div className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAVIGATION_LINKS.map((item, index) => (
                <li key={index}>
                  <a
                    href={`/${item.href}`}
                    className={`rounded-xl px-3 py-2 text-sm transition hover:bg-white/10 hover:text-yellow-400 ${
                      activeSection === item.href.replace("#", "")
                        ? "bg-white/10 text-yellow-400"
                        : "text-stone-200"
                    }`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/blog"
                  className="rounded-xl bg-white/10 px-3 py-2 text-sm text-yellow-400 transition hover:bg-white/15"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMobileMenuOpen}
            className="rounded-xl p-2 text-stone-200 transition hover:bg-white/10 lg:hidden"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <ul className="flex flex-col gap-1 border-t border-white/10 px-1 pb-2 pt-3 lg:hidden">
            {NAVIGATION_LINKS.map((item, index) => (
              <li key={index}>
                <a
                  href={`/${item.href}`}
                  className={`block rounded-xl px-3 py-2.5 text-base transition hover:bg-white/10 hover:text-yellow-400 ${
                    activeSection === item.href.replace("#", "")
                      ? "bg-white/10 text-yellow-400"
                      : "text-stone-200"
                  }`}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/blog"
                className="block rounded-xl bg-white/10 px-3 py-2.5 text-base text-yellow-400"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </a>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
