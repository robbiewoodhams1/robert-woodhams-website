"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, Search, X, Feather } from "lucide-react";
import site from "@/content/site.json";

export function Header({
  index,
}: {
  index: { title: string; terms: string; url: string }[];
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.theme = root.dataset.theme;
    } catch {}
  }
  const results = index.filter((e) =>
    (e.title + " " + e.terms)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        <Feather />
        {site.name}
      </Link>
      <nav className={open ? "visible" : ""}>
        {["home", ...Object.keys(site.sections), "about"].map((s) => {
          const href = s === "home" ? "/" : "/" + s;
          return (
            <Link
              key={s}
              href={href}
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {s}
            </Link>
          );
        })}
      </nav>
      <div className="tools">
        <button
          aria-label="Search archive"
          onClick={() => {
            setOpen(false);
            dialog.current?.showModal();
          }}
        >
          <Search />
        </button>
        <button aria-label="Toggle light and dark theme" onClick={toggle}>
          <Moon className="moon" />
          <Sun className="sun" />
        </button>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <dialog ref={dialog} aria-label="Search archive">
        <div className="flex items-center gap-3">
          <input
            type="search"
            autoFocus
            aria-label="Search archive"
            placeholder="Search the archive"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {results.map((e) => (
          <Link
            className="result"
            href={e.url}
            key={e.url}
            onClick={() => dialog.current?.close()}
          >
            {e.title} <small>{e.url.split("/")[1]}</small>
          </Link>
        ))}
        {!results.length && <p role="status">No matching entries.</p>}
      </dialog>
    </header>
  );
}
export function Progress() {
  const bar = useRef<HTMLProgressElement>(null);
  useEffect(() => {
    function update() {
      if (bar.current)
        bar.current.value =
          scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight);
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <progress aria-label="Reading progress" ref={bar} max="1" value={0} />;
}
