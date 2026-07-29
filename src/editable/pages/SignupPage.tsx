import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookmarkPlus, Check, Layers3, ShieldCheck } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableReveal } from '@/editable/shell/EditableReveal'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  const contributorSteps = ['Create a clean contributor account', 'Add sources with collection context', 'Keep every submission useful for readers']
  return (
    <EditableSiteShell>
      <main className="px-5 pb-16 pt-32 text-[var(--slot4-page-text)] sm:px-6 sm:pt-36 lg:px-8">
        <section className="mx-auto grid min-h-[calc(100vh-14rem)] max-w-[var(--editable-container)] items-center gap-10 lg:grid-cols-[0.9fr_1fr]">
          <EditableReveal>
            <div className="rounded-[3rem] border border-[var(--editable-border)] bg-white/86 p-7 shadow-[0_28px_90px_rgba(3,43,35,0.1)] sm:p-9">
              <div className="mb-7 grid grid-cols-2 gap-3">
                <div className="rounded-[1.5rem] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-4">
                  <BookmarkPlus className="h-5 w-5 text-[var(--slot4-accent)]" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-black/45">Add resources</p>
                </div>
                <div className="rounded-[1.5rem] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-4">
                  <ShieldCheck className="h-5 w-5 text-[var(--slot4-accent)]" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-black/45">Clean access</p>
                </div>
              </div>
              <h1 className="editable-display text-3xl font-bold">{pagesContent.auth.signup.formTitle}</h1>
              <EditableLocalSignupForm />
              <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">Already have an account? <Link href="/login" className="inline-flex items-center gap-1 font-semibold text-[var(--slot4-accent)] underline-offset-4 hover:underline">{pagesContent.auth.signup.loginCta} <ArrowRight className="h-3.5 w-3.5" /></Link></p>
            </div>
          </EditableReveal>
          <EditableReveal index={1}>
            <div className="relative overflow-hidden rounded-[3rem] bg-[var(--slot4-dark-bg)] p-8 text-white shadow-[0_30px_90px_rgba(3,43,35,0.18)] lg:p-12">
              <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[var(--slot4-accent)]/20 blur-3xl" />
              <Layers3 className="h-9 w-9 text-[var(--slot4-accent)]" />
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-white/50">{pagesContent.auth.signup.badge}</p>
              <h2 className="editable-display mt-5 max-w-xl text-5xl font-bold leading-[1] sm:text-6xl">{pagesContent.auth.signup.title}</h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/68">{pagesContent.auth.signup.description}</p>
              <div className="mt-9 grid gap-3">
                {contributorSteps.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/8 px-4 py-3 text-sm font-semibold text-white/76">
                    <Check className="h-4 w-4 text-[var(--slot4-accent)]" /> {item}
                  </div>
                ))}
              </div>
            </div>
          </EditableReveal>
        </section>
      </main>
    </EditableSiteShell>
  )
}
