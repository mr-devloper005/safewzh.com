import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Bookmark, Check, Globe2, Layers3, Search, ShieldCheck, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditableCategory, getEditableExcerpt, postHref } from '@/editable/cards/PostCards'
import { EditableReveal } from '@/editable/shell/EditableReveal'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = dc.shell.section

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function getContent(post?: SitePost | null) {
  return post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
}

function getField(post: SitePost, keys: string[]) {
  const content = getContent(post)
  for (const key of keys) {
    const value = content[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return ''
}

function cleanDomain(value: string) {
  return value.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/.*$/, '')
}

function domainOf(post: SitePost) {
  const url = getField(post, ['website', 'url', 'link'])
  return url ? cleanDomain(url) : 'curated source'
}

function ResourceMiniCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_18px_50px_rgba(3,43,35,0.08)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_80px_rgba(3,43,35,0.16)]">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]">
          <Bookmark className="h-5 w-5" />
        </span>
        <span className="text-xs font-bold text-black/35">0{index + 1}</span>
      </div>
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--slot4-accent)]">{getEditableCategory(post)}</p>
      <h3 className="editable-display mt-2 line-clamp-2 text-xl font-bold leading-tight">{post.title}</h3>
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 120)}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-black">
        Open resource <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  )
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const featured = pool.slice(0, 4)
  const collections = Array.from(new Set(pool.map((post) => getEditableCategory(post)).filter(Boolean))).slice(0, 6)

  return (
    <section className="relative overflow-hidden px-4 pb-14 pt-32 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(circle_at_50%_65%,rgba(17,159,131,0.22),transparent_36%)]" />
      <EditableReveal>
        <div className="mx-auto max-w-[var(--editable-container)] text-center">
          <p className={dc.type.eyebrow}>{pagesContent.home.hero.badge}</p>
          <h1 className="editable-display mx-auto mt-5 max-w-5xl text-balance text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-[5.7rem]">
            {pagesContent.home.hero.title.join(' ')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--slot4-muted-text)] sm:text-lg">{pagesContent.home.hero.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={primaryRoute} className={dc.button.primary}>
              {pagesContent.home.hero.primaryCta.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/search" className={dc.button.secondary}>
              <Search className="h-4 w-4" /> {pagesContent.home.hero.secondaryCta.label}
            </Link>
          </div>

          <div className="relative mx-auto mt-16 max-w-5xl">
            <div className="absolute inset-x-8 -bottom-8 h-28 rounded-full bg-[var(--slot4-accent)]/24 blur-3xl" />
            <div className="relative overflow-hidden rounded-[3rem] border border-black/10 bg-white/86 p-4 shadow-[0_32px_110px_rgba(3,43,35,0.18)] backdrop-blur">
              <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-[2.2rem] bg-[var(--slot4-dark-bg)] p-6 text-left text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/55">Library pulse</span>
                    <Sparkles className="h-5 w-5 text-[var(--slot4-accent)]" />
                  </div>
                  <h2 className="editable-display mt-10 text-4xl font-bold leading-none">Collections that stay useful.</h2>
                  <p className="mt-4 text-sm leading-7 text-white/65">A public shelf for tools, essays, references, and practical links.</p>
                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {['Verified', 'Tagged', 'Reusable'].map((item) => (
                      <span key={item} className="rounded-2xl border border-white/10 bg-white/8 px-3 py-3 text-center text-xs font-bold">{item}</span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 text-left sm:grid-cols-2">
                  {featured.length ? (
                    featured.map((post, index) => (
                      <ResourceMiniCard key={post.id || post.slug} post={post} href={postHref('sbm', post, primaryRoute)} index={index} />
                    ))
                  ) : (
                    ['Add a source URL', 'Choose a collection', 'Write useful context', 'Publish to the shelf'].map((item, index) => (
                      <div key={item} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_18px_50px_rgba(3,43,35,0.08)]">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]">
                          <Bookmark className="h-5 w-5" />
                        </span>
                        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--slot4-accent)]">Step 0{index + 1}</p>
                        <h3 className="editable-display mt-2 text-xl font-bold leading-tight">{item}</h3>
                        <p className="mt-3 text-sm leading-6 text-[var(--slot4-muted-text)]">The shelf fills from submitted resources as the library grows.</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {collections.length ? (
            <div className="mt-12 flex flex-wrap justify-center gap-2">
              {collections.map((collection) => (
                <Link key={collection} href={`${primaryRoute}?category=${encodeURIComponent(collection.toLowerCase())}`} className="rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-bold text-black/70 transition hover:-translate-y-0.5 hover:bg-white">
                  {collection}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </EditableReveal>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const labels = Array.from(new Set(pool.map((post) => getEditableCategory(post)).filter(Boolean))).slice(0, 10)
  if (!labels.length) return null
  return (
    <section className="overflow-hidden border-y border-black/10 bg-[var(--slot4-dark-bg)] py-5 text-white">
      <EditableReveal index={1}>
        <div className="flex animate-[marquee_28s_linear_infinite] gap-5 whitespace-nowrap">
          {[...labels, ...labels].map((label, index) => (
            <Link key={`${label}-${index}`} href={`${primaryRoute}?category=${encodeURIComponent(label.toLowerCase())}`} className="inline-flex items-center gap-4 text-2xl font-bold text-white/88 sm:text-4xl">
              {label} <span className="h-2 w-2 rounded-full bg-[var(--slot4-accent)]" />
            </Link>
          ))}
        </div>
      </EditableReveal>
    </section>
  )
}

export function EditableMagazineSplit({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const featured = pool.slice(0, 6)
  if (!featured.length) return null
  const features = [
    'Save the link, preserve the reason it matters, and make the source easy to revisit.',
    'Browse by collection instead of wandering through a loose stream of posts.',
    'Use compact facts like collection, domain, and tags to decide quickly.',
  ]
  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-[var(--editable-section-large)]`}>
        <EditableReveal index={2}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className={dc.type.eyebrow}>Everything organized</p>
              <h2 className={dc.type.sectionTitle}>A cleaner way to discover bookmarks that actually lead somewhere.</h2>
              <div className="mt-8 grid gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex gap-4 rounded-[1.5rem] border border-black/10 bg-white/70 p-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-accent)] text-white"><Check className="h-4 w-4" /></span>
                    <p className="text-sm font-semibold leading-7 text-black/70">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featured.map((post, index) => (
                <ResourceMiniCard key={post.id || post.slug} post={post} href={postHref('sbm', post, primaryRoute)} index={index} />
              ))}
            </div>
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])
  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      <section className="bg-white/70">
        <div className={`${container} py-[var(--editable-section-large)]`}>
          <EditableReveal index={3}>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                ['Collections', `${visible.length}+`, Layers3],
                ['Resources indexed', `${posts.length}+`, Bookmark],
                ['Domains represented', `${new Set(posts.map(domainOf)).size}+`, Globe2],
              ].map(([label, value, Icon]) => (
                <div key={String(label)} className="rounded-[2rem] border border-black/10 bg-white p-7">
                  <Icon className="h-6 w-6 text-[var(--slot4-accent)]" />
                  <p className="editable-display mt-8 text-5xl font-bold">{String(value)}</p>
                  <p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-black/45">{String(label)}</p>
                </div>
              ))}
            </div>
          </EditableReveal>
        </div>
      </section>

      {visible.map((section, sectionIndex) => (
        <section key={section.key} className={sectionIndex % 2 === 0 ? 'bg-[var(--slot4-page-bg)]' : 'bg-white/55'}>
          <div className={`${container} py-[var(--editable-section-medium)]`}>
            <EditableReveal index={sectionIndex + 4}>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className={dc.type.eyebrow}>{section.key === 'spotlight' ? 'Fresh shelf' : section.key === 'browse' ? 'Popular shelf' : 'Reference shelf'}</p>
                  <h2 className="editable-display mt-3 text-3xl font-bold leading-tight sm:text-5xl">
                    {section.key === 'spotlight' ? 'Recently added resources' : section.key === 'browse' ? 'Useful collections to browse' : 'Evergreen finds from the library'}
                  </h2>
                </div>
                <Link href={section.href || primaryRoute} className={dc.button.secondary}>View shelf <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {section.posts.slice(0, 8).map((post, index) => (
                  <ResourceMiniCard key={post.id || post.slug} post={post} href={postHref('sbm', post, primaryRoute)} index={index} />
                ))}
              </div>
            </EditableReveal>
          </div>
        </section>
      ))}
    </>
  )
}

export function EditableHomeCta() {
  const faqs = [
    ['What belongs here?', 'Useful links, references, tools, guides, and collections that help people find their next best resource.'],
    ['Can I search by topic?', 'Yes. Search scans titles, summaries, categories, tags, and resource details.'],
    ['How are resources organized?', 'Each item is grouped by collection and includes quick facts like domain, tags, and source context.'],
  ]
  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-[var(--editable-section-large)]`}>
        <EditableReveal index={7}>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="rounded-[3rem] bg-[var(--slot4-dark-bg)] p-8 text-white sm:p-10">
              <ShieldCheck className="h-8 w-8 text-[var(--slot4-accent)]" />
              <h2 className="editable-display mt-8 text-4xl font-bold leading-tight sm:text-5xl">Add a resource worth returning to.</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/68">Keep the library useful by submitting a bookmark, source, or collection note with clear context.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/create" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:-translate-y-0.5">Create resource</Link>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">Contact</Link>
              </div>
            </div>
            <div className="grid gap-3">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group rounded-[1.5rem] border border-black/10 bg-white p-5 open:shadow-[0_22px_70px_rgba(3,43,35,0.12)]">
                  <summary className="cursor-pointer list-none text-lg font-bold">{question}</summary>
                  <p className="mt-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}
