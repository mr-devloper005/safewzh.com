import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Bookmark, Check, Search, ShieldCheck } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableReveal } from '@/editable/shell/EditableReveal'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  const accessNotes = ['Submit resource notes', 'Return to draft context', 'Keep library contributions tidy']
  return (
    <EditableSiteShell>
      <main className="px-5 pb-16 pt-32 text-[var(--slot4-page-text)] sm:px-6 sm:pt-36 lg:px-8">
        <section className="mx-auto grid min-h-[calc(100vh-14rem)] max-w-[var(--editable-container)] items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
          <EditableReveal>
            <div className="relative overflow-hidden rounded-[3rem] bg-[var(--slot4-dark-bg)] p-8 text-white shadow-[0_30px_90px_rgba(3,43,35,0.18)] lg:p-12">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--slot4-accent)]/25 blur-3xl" />
              <Bookmark className="h-9 w-9 text-[var(--slot4-accent)]" />
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-white/50">{pagesContent.auth.login.badge}</p>
              <h1 className="editable-display mt-5 max-w-xl text-5xl font-bold leading-[1] sm:text-6xl">{pagesContent.auth.login.title}</h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/68">{pagesContent.auth.login.description}</p>
              <div className="mt-9 grid gap-3">
                {accessNotes.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/8 px-4 py-3 text-sm font-semibold text-white/76">
                    <Check className="h-4 w-4 text-[var(--slot4-accent)]" /> {item}
                  </div>
                ))}
              </div>
            </div>
          </EditableReveal>
          <EditableReveal index={1}>
            <div className="rounded-[3rem] border border-[var(--editable-border)] bg-white/86 p-7 shadow-[0_28px_90px_rgba(3,43,35,0.1)] sm:p-9">
              <div className="mb-7 grid grid-cols-2 gap-3">
                <div className="rounded-[1.5rem] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-4">
                  <ShieldCheck className="h-5 w-5 text-[var(--slot4-accent)]" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-black/45">Private access</p>
                </div>
                <div className="rounded-[1.5rem] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-4">
                  <Search className="h-5 w-5 text-[var(--slot4-accent)]" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-black/45">Library ready</p>
                </div>
              </div>
              <h2 className="editable-display text-3xl font-bold">{pagesContent.auth.login.formTitle}</h2>
              <EditableLocalLoginForm />
              <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="inline-flex items-center gap-1 font-semibold text-[var(--slot4-accent)] underline-offset-4 hover:underline">{pagesContent.auth.login.createCta} <ArrowRight className="h-3.5 w-3.5" /></Link></p>
            </div>
          </EditableReveal>
        </section>
      </main>
    </EditableSiteShell>
  )
}
