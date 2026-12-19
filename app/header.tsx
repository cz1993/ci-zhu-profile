"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, profile } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";
import { Icon } from "./icons";

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [current, setCurrent] = useState("#top");

  useEffect(() => {
    if (path !== "/") return;
    const sections = ["top", "work", "experience", "projects", "now"].map(id => document.getElementById(id));
    function update() {
      const active = sections.filter(node => node && node.getBoundingClientRect().top <= window.innerHeight * 0.33).at(-1);
      setCurrent(active?.id === "now" ? "/notes" : "#" + (active?.id ?? "top"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  const selected = path === "/" ? current : path.startsWith("/notes") ? "/notes" : "#work";
  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }
  const links = navigation.map(({ label, href }) => (
    <a key={href} href={href.startsWith("#") && path !== "/" ? "/" + href : href}
      onClick={closeMenu} aria-current={selected === href ? "location" : undefined}>{label}</a>
  ));
  return (
    <header className="topbar">
      <div className="container bar-inner">
        <a className="brand" href={path === "/" ? "#top" : "/"} aria-label="Ci Zhu home" onClick={closeMenu}>
          <svg width="56" height="34" aria-hidden="true" viewBox="0 0 60 36">
            <path fill="currentColor" d="M33 2H18a16 16 0 0 0 0 32h6l5-7H18a9 9 0 0 1 0-18h10Z"/>
            <path fill="var(--accent)" d="M36 2h23L38 27h19l-5 7H24L46 9H31Z"/>
          </svg>
        </a>
        <nav aria-label="Main" className="desktop-links">{links}</nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="contact-link" href={profile.links.linkedin} onClick={closeMenu}>
            <Icon name="message" size={17}/>Let’s connect
          </a>
        </div>
        <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMenu();
            menu.current?.querySelector("summary")?.focus();
          }
        }} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}>
          <summary aria-label="Navigation menu"><Icon name="menu"/><Icon name="close"/></summary>
          <nav aria-label="Mobile">{links}</nav>
        </details>
      </div>
    </header>
  );
}
