import { useState, useEffect } from "react";
import AnimatedButton from "components/Animation/AnimatedButton";
import type { NavInterface } from "../../constants/index";
import { navItems } from "../../constants/index";
import { Link, useLocation } from "react-router";
import { Plus } from "lucide-react";

const Navbar = () => {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname?.startsWith(href);
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav
        className="framer-8ub2i framer-o79hjd xl:pt-0! xl:px-0! pt-4! px-5!"
        style={{ width: "100%" }}
      >
        <div className="framer-1ncjz8p" data-framer-name="Left">
          <Link to="/" data-framer-name="Logo">
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-extrabold">
              ELKILANY
              <span className="text-red-500">*</span>
            </h1>
          </Link>
        </div>
        <div
          className="framer-6z0tfe flex items-center gap-3"
          data-framer-name="Right"
        >
          <div className="framer-fys3mi-container hidden lg:block">
            <div
              className="framer-K6JOt framer-xhgtb7 framer-v-xhgtb7"
              data-framer-name="Home Active"
              style={
                {
                  "--1haypc6": "50",
                  "--1lrcucg": "0",
                  "--l92lqt": "calc(calc(max(0, var(--1haypc6)) * 1px) / 2)",
                  "--srycvf": "row",
                } as React.CSSProperties
              }
            >
              {navItems.map((item: NavInterface) => {
                const active = isActive(item.href);
                return (
                  <div
                    key={item.href}
                    className={
                      active
                        ? "framer-1i98391-container"
                        : "framer-1rcgj5o-container"
                    }
                  >
                    <Link
                      to={item.href}
                      className={`framer-E9RME framer-ukWGR framer-R2TDl framer-ig0ue6 framer-v-${active ? "ig0ue6" : "1qmhkpf"} framer-wy6z75 nav-link`}
                      data-framer-name={active ? "Active" : "Not Active"}
                      style={{ opacity: active ? 1 : 0.5 }}
                    >
                      <div
                        className="framer-dkkg87 nav-text-animated"
                        data-framer-name="Text"
                      >
                        <div
                          className="framer-1xn2lzr nav-text-line nav-text-line-1"
                          data-framer-name="Text 1"
                          data-framer-component-type="RichTextContainer"
                        >
                          <p
                            className="framer-text framer-styles-preset-wxaxcv"
                            data-styles-preset="XqthePguL"
                          >
                            {item.label}
                          </p>
                        </div>
                        <div
                          className="nav-text-line nav-text-line-2"
                          data-framer-name="Text 2"
                          data-framer-component-type="RichTextContainer"
                        >
                          <p
                            className="framer-text framer-styles-preset-wxaxcv"
                            data-styles-preset="XqthePguL"
                          >
                            {item.label}
                          </p>
                        </div>
                      </div>
                      <div
                        className="framer-bmdrp8"
                        data-framer-name="Indicator Text"
                        data-framer-component-type="RichTextContainer"
                      >
                        <p className="framer-text framer-styles-preset-165katf">
                          {item.number}
                        </p>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="hidden lg:block">
            <AnimatedButton bg="#fff" />
          </div>
          <button
            className="lg:hidden bg-transparent border-none cursor-pointer p-2 z-100 text-white transition-opacity duration-200 hover:opacity-80 relative flex items-center justify-center"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <Plus
              className={`w-6 h-6 text-white transition-transform duration-300 ease-in-out ${
                isMobileMenuOpen ? "rotate-45" : "rotate-0"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 right-0 w-full h-fit bg-[#ff462e] overflow-y-auto transition-all duration-300 ease-in-out lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-full"
        }`}
        onClick={toggleMobileMenu}
      >
        <div
          className="h-full min-h-[50vh] flex flex-col py-6 px-5 max-w-full box-border"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-12 w-full">
            <Link to="/" className="block shrink-0" onClick={toggleMobileMenu}>
              <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-extrabold">
                ELKILANY
                <span className="text-red-500">*</span>
              </h1>
            </Link>
          </div>

          <nav className="flex flex-col gap-0 flex-1 w-full">
            {navItems.map((item: NavInterface, index) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`block py-6 text-white no-underline font-bold text-[28px] leading-tight transition-opacity duration-200 hover:opacity-90 ${
                    index === navItems.length - 1
                      ? "border-b-0"
                      : "border-b border-white/15"
                  } ${active ? "opacity-100" : "opacity-90"}`}
                  onClick={toggleMobileMenu}
                  style={{
                    fontFamily: '"Inter", "Inter Placeholder", sans-serif',
                  }}
                >
                  <span className="inline-block">
                    {item.label}{" "}
                    <sup className="text-sm text-white/50 font-normal align-super">
                      {item.number}
                    </sup>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mb-2 flex justify-start w-full">
            <AnimatedButton bg="#fff" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
