"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { mainNav, megaMenus } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/AuthProvider";

function hasMegaMenu(label: string): label is keyof typeof megaMenus {
  return label in megaMenus;
}

export function Header() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<keyof typeof megaMenus | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const dropdownCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelDropdownClose = () => {
    if (dropdownCloseTimer.current) {
      clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }
  };

  const scheduleDropdownClose = () => {
    cancelDropdownClose();
    dropdownCloseTimer.current = setTimeout(() => setActiveDropdown(null), 180);
  };

  useGSAP(
    () => {
      const panel = navRef.current?.querySelector(".tv-mega");
      if (!panel) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(panel, { autoAlpha: 0, y: -12, duration: 0.28, ease: "power2.out" });
        gsap.from(panel.querySelectorAll(".tv-mega__intro, .tv-mega__col"), {
          autoAlpha: 0,
          y: 10,
          duration: 0.35,
          stagger: 0.06,
          delay: 0.04,
          ease: "power2.out",
        });
      });

      return () => motion.revert();
    },
    { dependencies: [activeDropdown], revertOnUpdate: true },
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      scrollProgressRef.current?.style.setProperty("--scroll-progress", `${Math.min(progress, 1)}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => () => cancelDropdownClose(), []);

  return (
    <>
      <div ref={scrollProgressRef} className={cn("tv-scroll-progress", scrolled && "is-visible")} aria-hidden="true" />
      <header className={cn("tv-header", scrolled && "tv-header--scrolled", pathname === "/" && !scrolled && "tv-header--hero")}>
        <div className="tv-header__bar">
          <div className="tv-header__brand">
            <Link href="/" className="tv-header__logo" aria-label="Tekvers home">TEKVERS</Link>
            <span className="tv-header__divider" aria-hidden />
          </div>
          <nav
            ref={navRef}
            className="tv-header__nav"
            aria-label="Primary"
            onBlur={(event) => {
              if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
                setActiveDropdown(null);
              }
            }}
          >
            {mainNav.map((item) => {
              const label = item.label;
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              if (!hasMegaMenu(label)) {
                return (
                  <Link key={item.href} href={item.href} className={cn("tv-header__link", active && "is-active")}>
                    <span className="tv-header__link-text">{label}</span>
                  </Link>
                );
              }

              const expanded = activeDropdown === label;
              return (
                <button
                  key={item.href}
                  type="button"
                  className={cn("tv-header__link", (active || expanded) && "is-active")}
                  aria-haspopup="true"
                  aria-expanded={expanded}
                  aria-controls={expanded ? "tv-mega-menu" : undefined}
                  onMouseEnter={() => {
                    cancelDropdownClose();
                    setActiveDropdown(label);
                  }}
                  onMouseLeave={scheduleDropdownClose}
                  onFocus={() => setActiveDropdown(label)}
                  onClick={() => setActiveDropdown(label)}
                >
                  <span className="tv-header__link-text">{label}</span>
                  <span className="tv-mega-caret" aria-hidden>▾</span>
                </button>
              );
            })}
            {activeDropdown && (
              <div
                className="tv-mega"
                id="tv-mega-menu"
                onMouseEnter={cancelDropdownClose}
                onMouseLeave={scheduleDropdownClose}
              >
                <div className="tv-mega__inner">
                  <div className="tv-mega__intro">
                    <p className="tv-mega__title">{activeDropdown}</p>
                    <p className="tv-mega__text">{megaMenus[activeDropdown].description}</p>
                    <Link className="tv-mega__cta" href={megaMenus[activeDropdown].cta.href} onClick={() => setActiveDropdown(null)}>
                      {megaMenus[activeDropdown].cta.label} <span aria-hidden>→</span>
                    </Link>
                  </div>
                  {megaMenus[activeDropdown].groups.map((group) => (
                    <div className="tv-mega__col" key={group.heading}>
                      <p className="tv-mega__heading">{group.heading}</p>
                      <ul>
                        {group.items.map((entry) => (
                          <li key={entry.href}>
                            <Link className="tv-mega__link" href={entry.href} onClick={() => setActiveDropdown(null)}>
                              <span className="tv-mega__label">{entry.label}</span>
                              {"description" in entry && entry.description && (
                                <span className="tv-mega__description">{entry.description}</span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </nav>
          <div className="tv-header__actions">
            {user ? (
              <span className="tv-header__user">
                <span className="tv-header__hello">Hi, {user.name.split(" ")[0]}</span>
                <button type="button" className="tv-header__logout" onClick={logout}>Log out</button>
              </span>
            ) : !loading ? (
              <Link href="/login" className="tv-header__login">Log in</Link>
            ) : null}
            <Link href="/contact" className="tv-header__talk">Let&apos;s talk <span aria-hidden>↗</span></Link>
            <button className="tv-header__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <span className={cn("tv-burger", open && "is-open")} aria-hidden>
                <span /><span />
              </span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="tv-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <nav>
            <ul className="tv-menu__list">
              {[{ label: "Home", href: "/" }, ...mainNav, { label: "Contact", href: "/contact" }].map((item, i) => (
                <li key={item.href}>
                  <Link href={item.href} className="tv-menu__link" onClick={() => setOpen(false)}>
                    <span className="tv-menu__index">0{i + 1}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="tv-menu__auth">
              {user ? (
                <>
                  <p className="tv-menu__who">
                    <span className="tv-menu__avatar" aria-hidden>{user.name.trim().charAt(0).toUpperCase()}</span>
                    <span className="tv-menu__who-text">
                      <span className="tv-menu__who-label">Signed in as</span>
                      <span className="tv-menu__who-name">{user.name}</span>
                    </span>
                  </p>
                  <button type="button" className="tv-menu__logout" onClick={() => { setOpen(false); logout(); }}>Log out</button>
                </>
              ) : !loading ? (
                <>
                  <Link href="/login" className="tv-menu__btn tv-menu__btn--solid" onClick={() => setOpen(false)}>Log in</Link>
                  <Link href="/signup" className="tv-menu__btn tv-menu__btn--outline" onClick={() => setOpen(false)}>Sign up</Link>
                </>
              ) : null}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
