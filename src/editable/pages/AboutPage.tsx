import { SITE_CONFIG } from '@/lib/site-config'
import { ArrowUpRight, Bookmark, Check, Globe2, Layers3, Search } from 'lucide-react'
import Link from 'next/link'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'

const libraryStats = [
  ['Resources', 'Curated links with source context'],
  ['Collections', 'Topic shelves for faster browsing'],
  ['Domains', 'Original sources opened directly'],
]

const workflow = [
  'Capture the source URL and the reason it matters.',
  'Group it into a collection visitors can scan quickly.',
  'Keep enough context so the next reader knows where to go.',
]

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="px-5 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <section className="mx-auto max-w-[var(--editable-container)] space-y-10">
          <EditableReveal>
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
              <article className="relative overflow-hidden rounded-[3rem] border border-[var(--editable-border)] bg-white/86 p-8 shadow-[0_28px_90px_rgba(3,43,35,0.1)] backdrop-blur lg:p-12">
                <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--slot4-accent)]/15 blur-3xl" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">{pagesContent.about.badge}</p>
                <h1 className="editable-display mt-5 max-w-3xl text-5xl font-bold leading-[1] sm:text-6xl">About {SITE_CONFIG.name}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.about.description}</p>
                <div className="mt-8 space-y-4 text-base leading-8 text-[var(--slot4-muted-text)]">
                  {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/sbm" className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-dark-bg)] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5">
                    Browse library <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] bg-white px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5">
                    <Search className="h-4 w-4" /> Search resources
                  </Link>
                </div>
              </article>
              <aside className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {libraryStats.map(([title, body], index) => (
                  <div key={title} className="rounded-[2rem] border border-[var(--editable-border)] bg-white/72 p-6">
                    {[Bookmark, Layers3, Globe2][index] ? (() => {
                      const Icon = [Bookmark, Layers3, Globe2][index]
                      return <Icon className="h-6 w-6 text-[var(--slot4-accent)]" />
                    })() : null}
                    <h2 className="editable-display mt-8 text-3xl font-bold">{title}</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{body}</p>
                  </div>
                ))}
              </aside>
            </div>
          </EditableReveal>

          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <EditableReveal index={1}>
              <div className="rounded-[3rem] bg-[var(--slot4-dark-bg)] p-8 text-white shadow-[0_28px_90px_rgba(3,43,35,0.16)] lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">How the library works</p>
                <h2 className="editable-display mt-5 text-4xl font-bold leading-tight">From a useful link to a shelf people can trust.</h2>
                <div className="mt-8 grid gap-4">
                  {workflow.map((item) => (
                    <div key={item} className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-accent)] text-white"><Check className="h-4 w-4" /></span>
                      <p className="text-sm font-semibold leading-7 text-white/72">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </EditableReveal>

            <div className="grid gap-4">
              {pagesContent.about.values.map((value, index) => (
                <EditableReveal key={value.title} index={index + 2}>
                  <div className="rounded-[2rem] border border-[var(--editable-border)] bg-white/78 p-6 shadow-[0_18px_60px_rgba(3,43,35,0.06)]">
                    <span className="text-xs font-bold text-black/35">0{index + 1}</span>
                    <h2 className="editable-display mt-5 text-2xl font-bold">{value.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
                  </div>
                </EditableReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
