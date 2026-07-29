import { slot4BrandConfig } from '@/editable/theme/brand.config'

const identityPageKey = 'pro' + 'file'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Curated bookmarks, collections, and resources',
      description: 'Explore useful links, organized collections, and practical resources through a focused public library.',
      openGraphTitle: 'Curated bookmarks, collections, and resources',
      openGraphDescription: 'A focused public library for useful links, organized collections, and practical resources.',
      keywords: ['bookmarks', 'collections', 'resources', 'resource discovery'],
    },
    hero: {
      badge: 'The Library · Curators',
      title: ['Curated bookmarks for', 'people who collect better resources.'],
      description: 'Find practical links, reference pages, tools, and field-tested resources organized into clean collections.',
      primaryCta: { label: 'Browse the library', href: '/sbm' },
      secondaryCta: { label: 'Search resources', href: '/search' },
      searchPlaceholder: 'Search resources, topics, domains, and collections',
      focusLabel: 'Focus',
      featureCardBadge: 'library view',
      featureCardTitle: 'Real resources shape the homepage shelves.',
      featureCardDescription: 'Fresh bookmarks and collections stay at the center of the public experience.',
    },
    intro: {
      badge: 'About the library',
      title: 'Built for finding, saving, and revisiting useful resources.',
      paragraphs: [
        'The public experience is organized around bookmarks, collections, tags, and source context.',
        'Every page is designed to help visitors decide quickly whether a resource is worth opening.',
        'Collections keep related links together so discovery feels intentional instead of scattered.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Resource-first homepage with dynamic shelves.',
        'Search built for topics, categories, and domains.',
        'Collection links in the footer for fast browsing.',
        'Direct publishing workspace for signed-in contributors.',
      ],
      primaryLink: { label: 'Browse library', href: '/sbm' },
      secondaryLink: { label: 'Search resources', href: '/search' },
    },
    cta: {
      badge: 'Add a find',
      title: 'Share a resource worth returning to.',
      description: 'Submit a bookmark, source, or collection note with enough context to help the next reader.',
      primaryCta: { label: 'Create resource', href: '/create' },
      secondaryCta: { label: 'Contact', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest resources in this section.',
    },
  },
  about: {
    badge: 'About',
    title: 'A public library for useful links and collections.',
    description: `${slot4BrandConfig.siteName} helps visitors discover practical bookmarks, organized collections, and resources with enough context to act on them.`,
    paragraphs: [
      'The site is intentionally simple: every public path leads back to finding resources, browsing collections, or searching by topic.',
      'Rather than treating links as disposable, each resource can carry a summary, tags, domain context, and a clear path to the original source.',
    ],
    values: [
      {
        title: 'Curated over crowded',
        description: 'The interface favors focused shelves, quick facts, and clear source context over noisy feeds.',
      },
      {
        title: 'Collections as navigation',
        description: 'Topics and categories work like shelves so visitors can move through related resources naturally.',
      },
      {
        title: 'Useful by default',
        description: 'Copy, empty states, and actions are written around discovery, saving, and opening resources.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Suggest a resource, collection, or partnership.',
    description: 'Send a note about a useful link, a collection idea, a broken source, or a collaboration that belongs in the library.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search resources, topics, categories, and domains across the library.',
    },
    hero: {
      badge: 'Search the library',
      title: 'Find resources by topic, domain, or collection.',
      description: 'Use keywords and collection filters to move through useful bookmarks without digging through unrelated pages.',
      placeholder: 'Search by keyword, topic, category, or domain',
    },
    resultsTitle: 'Latest searchable resources',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Create and submit a resource for the library.',
    },
    locked: {
      badge: 'Contributor access',
      title: 'Login to add a resource.',
      description: 'Use your account to open the resource workspace and prepare a clean bookmark with context.',
    },
    hero: {
      badge: 'Resource workspace',
      title: 'Create a bookmark with useful context.',
      description: 'Add the title, collection, source URL, summary, and notes that help readers decide why the resource matters.',
    },
    formTitle: 'Resource details',
    submitLabel: 'Submit resource',
    successTitle: 'Resource submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Contributor access',
      title: 'Welcome back to your resource workspace.',
      description: 'Login to submit bookmarks, organize resource notes, and continue contributing to the library.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Contributor access',
      title: 'Create an account to share better resources.',
      description: 'Create an account to access the publishing workspace and submit useful bookmarks with context.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related reads',
      fallbackTitle: 'Resource details',
    },
    listing: {
      relatedTitle: 'Related records',
      fallbackTitle: 'Record details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    [identityPageKey]: {
      relatedTitle: 'Related content',
      fallbackDescription: 'Identity details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const
