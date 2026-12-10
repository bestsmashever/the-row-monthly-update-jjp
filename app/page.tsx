import LatestUpdatePage, { metadata as latestMetadata } from './updates/2026-12/page'
import { LATEST_UPDATE } from '@/constants/monthlyUpdates'

// The home page is the permanent "latest update" link: it renders the newest month in place
// (no redirect), so the URL never changes. When a new month is added, point the import above
// and RENDERED_UPDATE at it; the build stops if they do not match LATEST_UPDATE.
const RENDERED_UPDATE = '2026-12'

if (RENDERED_UPDATE !== LATEST_UPDATE.id) {
  throw new Error(
    `app/page.tsx renders ${RENDERED_UPDATE} but the latest update is ${LATEST_UPDATE.id}; update the import.`,
  )
}

export const metadata = latestMetadata

export default LatestUpdatePage
