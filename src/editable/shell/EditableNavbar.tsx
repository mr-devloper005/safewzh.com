'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, LogIn, Menu, PlusCircle, Search, UserPlus, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

const staticLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()

  const linkClass = (href: string) => {
    const active = pathname === href || pathname.startsWith(`${href}/`)
    return `rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
      active ? 'bg-black text-white' : 'text-black/70 hover:bg-black/5 hover:text-black'
    }`
  }

  const authActions = session ? (
    <>
      <Link href="/create" className="hidden items-center gap-2 rounded-full bg-[var(--editable-cta-bg)] px-4 py-2 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 sm:inline-flex">
        <PlusCircle className="h-4 w-4" /> Create
      </Link>
      <button type="button" onClick={logout} className="hidden rounded-full px-4 py-2 text-sm font-semibold text-black/65 transition hover:bg-black/5 hover:text-black sm:inline-flex">
        Logout
      </button>
    </>
  ) : (
    <>
      <Link href="/login" className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-black/65 transition hover:bg-black/5 hover:text-black sm:inline-flex">
        <LogIn className="h-4 w-4" /> Login
      </Link>
      <Link href="/signup" className="hidden items-center gap-2 rounded-full bg-[var(--editable-cta-bg)] px-4 py-2 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 sm:inline-flex">
        <UserPlus className="h-4 w-4" /> Sign up
      </Link>
    </>
  )

  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-50 px-4">
      <nav className="pointer-events-auto mx-auto flex min-h-[56px] w-full max-w-[760px] items-center gap-2 rounded-full border border-black/10 bg-white/82 p-1.5 shadow-[0_18px_60px_rgba(3,43,35,0.14)] backdrop-blur-xl">
        <Link href="/" className="group flex h-11 shrink-0 items-center gap-2 rounded-full bg-[var(--slot4-dark-bg)] py-1 pl-1 pr-4 text-white">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white">
            <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-8 w-8 object-contain" />
          </span>
          <span className="editable-display hidden max-w-[160px] truncate text-sm font-bold sm:block">{SITE_CONFIG.name}</span>
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-1 md:flex">
          {staticLinks.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </div>

        <Link href="/search" aria-label="Search" className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-black transition duration-300 hover:-translate-y-0.5 hover:border-[var(--slot4-accent)]">
          <Search className="h-4 w-4" />
        </Link>

        <div className="hidden shrink-0 items-center gap-1 lg:flex">{authActions}</div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-black/8 text-black lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="pointer-events-auto mx-auto mt-3 w-full max-w-[520px] rounded-[2rem] border border-black/10 bg-white/94 p-3 shadow-[0_24px_80px_rgba(3,43,35,0.18)] backdrop-blur-xl lg:hidden">
          <div className="grid gap-1">
            {[{ label: 'Home', href: '/' }, ...staticLinks, { label: 'Search', href: '/search' }, ...(session ? [{ label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }])].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-full px-4 py-3 text-sm font-bold text-black transition hover:bg-black/5">
                {item.label}
                <ArrowUpRight className="h-4 w-4 opacity-45" />
              </Link>
            ))}
            {session ? (
              <button type="button" onClick={() => { logout(); setOpen(false) }} className="rounded-full px-4 py-3 text-left text-sm font-bold text-black/65 transition hover:bg-black/5">
                Logout
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  )
}
