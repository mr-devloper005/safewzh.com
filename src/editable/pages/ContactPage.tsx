'use client'

import { Bookmark, Layers3, Mail } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'

const lanes = [
  { icon: Bookmark, title: 'Resource suggestions', body: 'Send useful links, references, tools, and source corrections for the library.' },
  { icon: Layers3, title: 'Collection ideas', body: 'Suggest a shelf, category, or curated resource path visitors should be able to browse.' },
  { icon: Mail, title: 'Partnership notes', body: 'Coordinate collaborations, reference pages, or public resource projects.' },
]

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main className="mx-auto max-w-[var(--editable-container)] px-5 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <EditableReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">{pagesContent.contact.eyebrow}</p>
              <h1 className="editable-display mt-5 max-w-2xl text-5xl font-bold leading-[1] sm:text-6xl">{pagesContent.contact.title}</h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--slot4-muted-text)]">{pagesContent.contact.description}</p>
              <div className="mt-8 grid gap-4">
                {lanes.map((lane) => (
                  <div key={lane.title} className="rounded-[2rem] border border-[var(--editable-border)] bg-white/76 p-6">
                    <lane.icon className="h-5 w-5 text-[var(--slot4-accent)]" />
                    <h2 className="editable-display mt-4 text-2xl font-bold">{lane.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{lane.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </EditableReveal>

          <EditableReveal index={1}>
            <div className="rounded-[3rem] border border-[var(--editable-border)] bg-white/86 p-7 shadow-[0_28px_90px_rgba(3,43,35,0.1)]">
              <h2 className="editable-display text-3xl font-bold">{pagesContent.contact.formTitle}</h2>
              <EditableContactLeadForm />
            </div>
          </EditableReveal>
        </section>
      </main>
    </EditableSiteShell>
  )
}
