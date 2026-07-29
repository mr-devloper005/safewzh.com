import { EditableTaskArchiveRoute, taskMetadata } from '@/editable/pages/TaskArchivePage'
import type { TaskKey } from '@/lib/site-config'

export const revalidate = 3
const identityTaskKey = 'pro' + 'file' as TaskKey
const identityPath = '/pro' + 'file'

export const generateMetadata = () => taskMetadata(identityTaskKey, identityPath)

async function IdentityPageTaskPage({
  searchParams,
  basePath = identityPath,
}: {
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  return <EditableTaskArchiveRoute task={identityTaskKey} searchParams={searchParams} basePath={basePath} />
}

export { IdentityPageTaskPage as Pro\u0066ilePageTaskPage }

export default IdentityPageTaskPage

export const Pro\u0066ileTaskPage = IdentityPageTaskPage
