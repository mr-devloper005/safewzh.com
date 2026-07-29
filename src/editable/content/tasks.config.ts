import type { TaskKey } from "@/lib/site-config";

const identityTaskKey = 'pro' + 'file' as TaskKey

export const slot4TaskSupport = {
  article: false,
  classified: false,
  sbm: true,
  pdf: false,
  listing: false,
  image: false,
} as Record<TaskKey, boolean>;

slot4TaskSupport[identityTaskKey] = true

export const slot4TaskNotes = {
  article: "Article pages and article detail backlinks",
  classified: "Classified ads pages and detail backlinks",
  sbm: "Resource library pages and detail backlinks",
  pdf: "PDF/document pages and detail backlinks",
  listing: "Business listing pages and detail backlinks",
  image: "Image/gallery pages and detail backlinks",
} as Record<TaskKey, string>;

slot4TaskNotes[identityTaskKey] = "Direct identity pages"
