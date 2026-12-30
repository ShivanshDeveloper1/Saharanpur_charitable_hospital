import Link from 'next/link'
import { Calendar, Phone, MessageCircle, ArrowRight } from 'lucide-react'
import { SITE } from '@/lib/site'

const DEPARTMENTS = [
  { name: 'Orthopaedics & Joint Replacement', href: '/services/orthopaedics' },
  { name: 'Gynaecology & Obstetrics', href: '/services/gynaecology' },
  { name: 'Paediatrics', href: '/services/paediatrics' },
  { name: 'General Medicine', href: '/services/general-physician' },
  { name: 'General & Laparoscopic Surgery', href: '/services/general-surgery' },
]

export default function SidebarForm() {
  const whatsappNumber = SITE.phone.replace(/[^0-9]/g, '')

  return (
    <div className="rounded-2xl border border-medical-line/20 bg-surface p-6 shadow-xs">
      <span className="type-label inline-block rounded-full bg-medical-blue/40 px-3 py-1 text-primary-dark">
        OPD &amp; Appointments
      </span>

      <h3 className="type-h3 mt-3 text-primary-dark">
        Consult Our Hospital Team
      </h3>

      <p className="type-small mt-2 text-text-muted">
        OPD consultations run Monday to Saturday (closed Sunday). Emergency &amp; hospital services operate 24/7.
      </p>

      <div className="mt-5 space-y-2.5">
        <Link
          href="/book-appointment"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-red px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Calendar className="h-4 w-4" />
          <span>Book OPD Appointment</span>
        </Link>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${SITE.phone}`}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-medical-line/25 bg-medical-blue/25 px-3 py-2.5 text-xs font-semibold text-primary-dark transition hover:bg-medical-blue/50"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>Call Now</span>
          </a>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-medical-line/25 bg-background px-3 py-2.5 text-xs font-semibold text-primary-dark transition hover:bg-medical-blue/30"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        <p className="text-center type-small text-text-muted pt-0.5">
          Helpline: <a href={`tel:${SITE.phone}`} className="font-semibold text-primary-dark hover:text-accent-red transition-colors">{SITE.phoneDisplay}</a>
        </p>
      </div>

      <div className="mt-6 border-t border-medical-line/15 pt-5">
        <h4 className="type-label text-primary-dark mb-3">
          Our 5 Departments
        </h4>

        <ul className="space-y-1.5">
          {DEPARTMENTS.map((dept) => (
            <li key={dept.href}>
              <Link
                href={dept.href}
                className="group flex items-center justify-between rounded-lg px-2.5 py-2 type-small font-medium text-foreground transition-colors hover:bg-medical-blue/25 hover:text-primary-dark"
              >
                <span>{dept.name}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-medical-line transition-transform group-hover:translate-x-0.5 group-hover:text-accent-red" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
