"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { EASE } from "./motion";

const STORAGE_KEY = "cc-announce-fx-dismissed";

/**
 * Slim bar above the header announcing the currency converter. Visitors can
 * close it, and it stays closed for them. Hidden on the converter page itself.
 */
export function AnnouncementBar() {
  const pathname = usePathname();
  // Starts hidden so the server render and first client render match; shown
  // after mount unless this visitor has already closed it.
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {}
    setShow(!dismissed);
  }, []);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  const visible = show && pathname !== "/currency-converter";

  // Lets the hero subtract the bar's height so it still fits one screen.
  useEffect(() => {
    document.documentElement.style.setProperty("--bar-h", visible ? "2.5rem" : "0px");
  }, [visible]);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.aside
          aria-label="Announcement"
          className="overflow-hidden bg-navy text-white"
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="relative mx-auto flex max-w-7xl items-center justify-center px-12 py-2.5 sm:px-8">
            <Link
              href="/currency-converter"
              className="group inline-flex items-center gap-2 text-center text-[0.8rem] sm:text-sm"
            >
              <span className="rounded-full bg-sky px-2 py-0.5 font-display text-[0.65rem] font-medium uppercase tracking-wider text-navy-900">
                New
              </span>
              <span>
                Compare today&rsquo;s naira exchange rates with our currency converter
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Close announcement"
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
