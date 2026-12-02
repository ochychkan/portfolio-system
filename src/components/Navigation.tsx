"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";

type NavigationItem = {
  /** Напис пункту. */
  label: string;
  /** Адреса сторінки. */
  href: string;
};

const siteItems: NavigationItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "About me", href: "/about" },
  { label: "Contact", href: "/contact" },
];

type NavigationProps = {
  /** Пункти меню. За замовчуванням — пункти з плану сайту. */
  items?: NavigationItem[];
  /** Адреса поточної сторінки: пункт із таким `href` позначається активним. */
  activeHref?: string;
  /** Назва кнопки-бургера для читачів екрана: на екрані видно тільки іконку. */
  menuLabel?: string;
};

const control =
  "rounded-control text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const itemBase = `block px-4 py-2 font-body text-nav ${control}`;

const activeItem = "underline decoration-2 underline-offset-8";

// На вузькому екрані список — панель поверх контенту: absolute не зсуває сторінку.
const list =
  "flex gap-2 max-md:absolute max-md:inset-x-0 max-md:top-full max-md:z-10 max-md:mt-2 max-md:flex-col max-md:rounded-card max-md:border-2 max-md:border-accent max-md:bg-canvas max-md:p-4";

/** Меню сайту. На вузькому екрані згортається в кнопку. */
export function Navigation({
  items = siteItems,
  activeHref,
  menuLabel = "Menu",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Повертаємо фокус на кнопку, щоб людина з клавіатурою не загубилася.
      toggleRef.current?.focus();
    }

    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  // Фокус пішов за межі меню (Tab): закриваємо, щоб панель не закривала сторінку.
  function handleBlur(event: FocusEvent<HTMLElement>) {
    const next = event.relatedTarget;
    if (next && !event.currentTarget.contains(next)) setOpen(false);
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      onBlur={handleBlur}
      className="relative flex w-full justify-end"
    >
      <div className="md:hidden">
        <button
          ref={toggleRef}
          type="button"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen(!open)}
          className={`cursor-pointer p-3 ${control}`}
        >
          <BurgerIcon />
        </button>
      </div>
      <ul id={listId} className={open ? list : `${list} max-md:hidden`}>
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={active ? `${itemBase} ${activeItem}` : itemBase}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function BurgerIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
