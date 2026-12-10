import type { Metadata } from 'next'

import MonthlyUpdateShell from '@/components/pages/MonthlyUpdateShell'
import Dec2026Body from '@/components/updates/2026-12/Dec2026Body'
import SectionNav, {
  type MonthlyUpdateLink,
  type NavSection,
} from '@/components/navigation/SectionNav'
import { MONTHLY_UPDATES } from '@/constants/monthlyUpdates'

export const metadata: Metadata = {
  title: 'The Row Market Update - December 2026',
  description: 'December 2026 Market Intelligence Report',
}

export default function Dec2026UpdatePage() {
  const sections: NavSection[] = [
    { id: 'land-pipeline', label: 'Land Pipeline' },
    { id: 'overview', label: 'Overview' },
    { id: 'potential-land-sales', label: 'Debt Maps' },
    { id: 'block-2-retail', label: 'Block 2 & Block 1 Retail' },
    { id: '3d-films', label: '3D Films' },
    { id: 'retail-core-master-plan', label: 'Retail Core & Master Plan' },
    { id: 'del-via-multifamily', label: 'Del Via Multifamily' },
    { id: 'austin-market', label: 'Austin Market' },
    { id: 'key-indicators', label: 'Key Indicators' },
  ]

  const monthlyUpdates: MonthlyUpdateLink[] = [
    {
      label: 'Home (Latest)',
      href: '/',
      target: '_blank',
      rel: 'noopener noreferrer',
    },
    ...MONTHLY_UPDATES.map((u) => ({ label: u.label, href: u.href })),
  ]

  return (
    <MonthlyUpdateShell
      theme="agora"
      headerTitle="Monthly Market Update"
      reportPeriod="December 2026"
      sideNav={
        <SectionNav
          sections={sections}
          monthlyUpdates={monthlyUpdates}
          monthlyUpdatesLabel="Monthly Updates"
        />
      }
    >
      <Dec2026Body />
    </MonthlyUpdateShell>
  )
}
