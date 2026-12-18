"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavItem } from "@/data/NavbarData";
import { doctorsData } from "@/data/doctors";

type MobileMenuProps = {
  items: NavItem[];
};

const MobileMenu = ({ items }: MobileMenuProps) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  const bookAppointment = () => {
    close();
    router.push("/book-appointment");
  };

  return (
    <div className="lg:hidden">
      {/* Hamburger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {/* Dropdown Panel (sits under the nav bar) */}
      {open && (
        <div className="absolute left-0 top-full z-50 max-h-[80vh] w-full overflow-y-auto border-t border-white/10 bg-primary-dark px-4 pb-5 pt-2 shadow-xl">
          <ul className="flex flex-col">
            {items.map((item: NavItem) => {
              const isDoctorsMenu = item.label === "Doctors";
              // Same rule as the laptop navbar: an item has a dropdown if it has children
              const hasDropdown = !!item.children;
              const isExpanded = expanded === item.label;

              if (!hasDropdown) {
                return (
                  <li key={item.label} className="border-b border-white/10">
                    <Link
                      href={item.href || "#"}
                      onClick={close}
                      className="block py-3 font-medium text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.label} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setExpanded(isExpanded ? null : item.label)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between py-3 text-left font-medium text-white"
                  >
                    {item.label}
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isExpanded && (
                    <div className="mb-3 flex flex-col gap-1 rounded-xl bg-white/5 p-2">
                      {isDoctorsMenu ? (
                        <>
                          {doctorsData.map((doctor) => (
                            <Link
                              key={doctor.slug}
                              href={`/doctor/${doctor.slug}`}
                              onClick={close}
                              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/10"
                            >
                              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/20 bg-slate-100">
                                <Image
                                  src={doctor.image}
                                  alt={doctor.name}
                                  fill
                                  sizes="36px"
                                  className="object-cover object-top"
                                />
                              </div>
                              <div className="flex min-w-0 flex-col">
                                <span className="truncate text-xs font-bold text-white">
                                  {doctor.name}
                                </span>
                                <span className="truncate text-[11px] font-medium text-slate-300">
                                  {doctor.specialty}
                                </span>
                              </div>
                            </Link>
                          ))}

                          <Link
                            href="/#doctors-section"
                            onClick={close}
                            className="mt-1 block rounded-lg bg-white/10 px-3 py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-white/20"
                          >
                            View All Doctors &rarr;
                          </Link>
                        </>
                      ) : (
                        item.children?.map((child: NavItem) => (
                          <Link
                            key={child.label}
                            href={child.href || "#"}
                            onClick={close}
                            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10"
                          >
                            {child.label}
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={bookAppointment}
            className="mt-4 w-full rounded-2xl bg-accent-red px-6 py-3 font-bold text-text-light shadow-md transition-all duration-300 hover:bg-red-700 active:scale-95"
          >
            Book Appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;