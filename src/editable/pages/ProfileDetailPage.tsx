import { EditableTaskDetailRoute, generateEditableDetailMetadata } from '@/editable/pages/TaskDetailPage'
import type { TaskKey } from '@/lib/site-config'

export const revalidate = 3
const identityTaskKey = 'pro' + 'file' as TaskKey

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  return generateEditableDetailMetadata(identityTaskKey, params)
}

async function IdentityDetailPage({ params }: { params: Promise<{ username: string }> }) {
  return <EditableTaskDetailRoute task={identityTaskKey} params={params} />
}

export default IdentityDetailPage
