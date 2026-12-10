import InvestmentThesis from '@/components/InvestmentThesis'
import MasterPlan from '@/components/MasterPlan'
import RetailDestination from '@/components/RetailDestination'
import RetailCorePhasing from '@/components/RetailCorePhasing'
import RetailCoreRendering from '@/components/RetailCoreRendering'
import MarketFundamentals from '@/components/MarketFundamentals'
import DebtMapSequence from '@/components/updates/2026-07/DebtMapSequence'
import LandPipeline3D from '@/components/updates/2026-12/LandPipeline3D'
import amazonAndAeMapImage from '@/public/Amazon and AE Map_May 2026.jpg'
import rowDebtMapImage from '@/public/The Row Debt Map.jpg'
import theRowIcsc1Image from '@/public/The Row_ICSC_1.jpg'
import theRowIcsc2Image from '@/public/The Row_ICSC_2.jpg'
import theRowIcsc3Image from '@/public/The Row_ICSC_3.jpg'
import theRowIcsc4Image from '@/public/The Row_ICSC_4.jpg'

function KeyIndicatorCard({
  value,
  label,
  context,
}: {
  value: string
  label: string
  context: string
}) {
  return (
    <div className="metric-card market-indicator-card">
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
      <div className="metric-context">{context}</div>
    </div>
  )
}

function ExecutiveSummary() {
  const summaryItems = [
    {
      label: 'Amazon Closings',
      value: '12/15 · 12/17',
      detail:
        'Amazon 1.0 (53 ac) targeted for 12/15 with the Prosperity refinance; Amazon 2.0 (25 ac) for 12/17.',
    },
    {
      label: 'Block 1 Repurchase',
      value: '$11.3M',
      detail:
        'Funded by a $7.36M Prosperity Bank loan and about $5M of equity, which we are raising now.',
    },
    {
      label: 'Austin Energy',
      value: 'Negotiating',
      detail:
        'Final offer package received 11/19; price talks under way. AE expects to close about 90 days after price is agreed.',
    },
    {
      label: 'Del Via',
      value: '84.36%',
      detail: 'Leased as of 12/6/2026 (occupied 80.78%), up from 71.33% leased on 8/2.',
    },
  ]

  return (
    <section className="executive-summary" aria-label="Executive summary">
      <div className="executive-summary-copy">
        <h2>December Executive Summary</h2>
        <p>
          The two Amazon closings are set for mid-December. After they close, the
          focus moves to the Block 1 repurchase, Block 2 capitalization and the
          Austin Energy sale.
        </p>
      </div>
      <div className="executive-summary-grid">
        {summaryItems.map(({ detail, label, value }) => (
          <div key={label} className="executive-summary-card">
            <div className="summary-label">{label}</div>
            <div className="summary-value">{value}</div>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Dec2026Body() {
  return (
    <>
      <ExecutiveSummary />

      <div id="land-pipeline-3d" className="scroll-mt-24" />
      <section className="mb-8 sm:mb-10 md:mb-12">
        <h3 className="section-title">Land Pipeline in 3D</h3>
        <LandPipeline3D />
      </section>

      <InvestmentThesis
        anchors={{
          overviewId: 'overview',
          landSalesId: 'potential-land-sales',
          block2RetailId: 'block-2-retail',
        }}
        retailUpdateContent={
          <ul className="overview-section-list mt-2 space-y-3">
            <li>
              <strong>Block 2:</strong> Site is shovel ready. Taco More is now the
              planned tenant for Suites 215/220 (LOI in negotiation), in place of the
              Presidium office we had planned there. We are in discussions with a
              bank that may take the entire pad. We expect all spaces to have signed
              leases by the time we capitalize the vertical development. A 3D
              walkthrough of the finished project is at{' '}
              <a
                href="https://the-row-block2-presentation.vercel.app/film"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                the-row-block2-presentation.vercel.app/film
              </a>
              .
            </li>
            <li>
              <strong>Block 1 (HEB):</strong> We plan to repurchase the 17-acre site
              for $11.3M, funded by a $7.36M Prosperity Bank loan (WSJ Prime + 0.25%,
              5.50% floor, 36 months, interest only, repaid from land sales) and about
              $5M of equity. Our land planner&apos;s options fit retail pads plus two
              phases of MF, or one MF phase and a hotel. Retail LOIs received along
              Hwy 71 support the value; we will act on them after the repurchase
              closes and the site plan is set.
            </li>
            <li>
              <strong>Blocks 3 &amp; 7:</strong> Already permitted. The focus moves
              here once the Block 1 repurchase closes and Block 2 starts. The AC
              Hotel is waiting for Opportunity Zone 2.0 capital (the program starts
              in January 2027). Crunch Fitness has shown interest in about 30,000 SF.
            </li>
          </ul>
        }
        amazonSectionTitle="Potential Land Sales"
        amazonHeroImage={amazonAndAeMapImage}
        amazonHeroAlt="Amazon and Austin Energy Map"
        debtMapTone="neutral"
        debtMapPrimaryTitle="Debt Position Before the Amazon Closings"
        debtMapPrimaryImage={rowDebtMapImage}
        debtMapPrimaryAlt="The Row Debt Map"
        debtMapSequenceContent={<DebtMapSequence />}
        showMasterPlanHeading={false}
        austinEnergySubstationText="Austin Energy sent its initial offer package on 10/15 and its final offer package on 11/19. AE calls the final offer a procedural step and has invited further price discussions, which we expect over the next two weeks. Once price is agreed, AE expects to close in about 90 days."
        block2RetailImages={[
          { src: theRowIcsc1Image, alt: 'The Row ICSC 1' },
          { src: theRowIcsc2Image, alt: 'The Row ICSC 2' },
          { src: theRowIcsc3Image, alt: 'The Row ICSC 3' },
          { src: theRowIcsc4Image, alt: 'The Row ICSC 4' },
        ]}
        block2RetailTitle="Block 2 & Block 1 Retail"
        retailCoreMasterPlanContent={
          <>
            <strong>Debt:</strong> The Prosperity refinance is set to close with
            Amazon 1.0 on 12/15. Texas Heritage approved an extension of the Velocity
            Land Holdings loans to 6/30/2027 on 12/9; loan documents are next.
          </>
        }
        underContract53AcresLabel="1.0 Closing (53 Acres)"
        underContract53AcresText={
          <>
            The Amazon 1.0 (DUA4) closing documents are largely in final form, and
            closing is targeted for 12/15/2026 together with the Prosperity
            refinance. The main open item is the Set Aside Agreement, which confirms
            how the post-closing infrastructure work is funded.
          </>
        }
        additional25AcresLoiLabel="2.0 Closing (25 Acres)"
        additional25AcresLoiText="The Amazon 2.0 (SUS1) documents mirror Amazon 1.0. Closing is targeted for 12/17/2026."
        delViaSummaryLabel="Del Via Lease-Up "
        delViaSummaryText="As of 12/6/2026, Occupied 80.78% | Leased 84.36%; Market Rent: $2.04/sf | $1,676/unit (Yardi Box Score). Leased is up from 71.33% on 8/2/2026."
      />

      <div id="retail-core-master-plan" className="scroll-mt-24" />
      <section className="mb-8 sm:mb-10 md:mb-12">
        <h3 className="section-title">Retail Core & Master Plan</h3>
        <MasterPlan />
        <RetailDestination />
      </section>

      <section className="mb-8 sm:mb-10 md:mb-12">
        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          <div>
            <h4 className="report-subtitle">Retail Core Phasing</h4>
            <RetailCorePhasing />
          </div>
          <div>
            <h4 className="report-subtitle">Retail Core Rendering</h4>
            <RetailCoreRendering />
          </div>
        </div>
      </section>

      <MarketFundamentals
        anchors={{
          delViaId: 'del-via-multifamily',
          austinMarketId: 'austin-market',
        }}
        austinMarketTitle="Austin Market"
        variant="agora"
        includeAustinSurfClub
        includeSpaceXTerafab
        marketContentVariant="june2026"
        beforeAustinMarketContent={
          <>
            <p className="report-lede market-lede">
              Recent announcements and active projects point to a broader demand base
              across Austin: aviation jobs at AUS, semiconductor investment east and
              north of the city, life sciences expansion, and grid infrastructure are
              all adding institutional capital and skilled employment to the region.
            </p>

            <div id="key-indicators" className="scroll-mt-24" />
            <h4 className="report-subtitle report-subtitle--compact">Key Indicators</h4>

            <div className="market-indicator-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <KeyIndicatorCard value="2,000" label="Southwest AUS crew-base jobs" context="New pilot and flight-attendant base" />
              <KeyIndicatorCard value="26 gates" label="AUS Concourse B" context="New midfield concourse capacity" />
              <KeyIndicatorCard value="$71M" label="Arm Austin investment" context="320+ semiconductor lab jobs" />
              <KeyIndicatorCard value="$280M" label="SpaceX Bastrop investment" context="400+ advanced-packaging jobs" />
              <KeyIndicatorCard value="40 MW" label="Austin Energy storage" context="Base Power residential batteries" />
              <KeyIndicatorCard value="200" label="Rare-disease genomics jobs" context="3billion US, $8.1M lab" />
            </div>
          </>
        }
      />
    </>
  )
}
