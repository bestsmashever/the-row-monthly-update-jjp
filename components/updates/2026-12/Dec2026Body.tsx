import InvestmentThesis from '@/components/InvestmentThesis'
import MasterPlan from '@/components/MasterPlan'
import RetailDestination from '@/components/RetailDestination'
import RetailCorePhasing from '@/components/RetailCorePhasing'
import RetailCoreRendering from '@/components/RetailCoreRendering'
import MarketFundamentals, { type CompanySection } from '@/components/MarketFundamentals'
import DebtMapStages from '@/components/updates/2026-12/DebtMapStages'
import LandPipelineMap from '@/components/updates/2026-12/LandPipelineMap'
import theRowIcsc1Image from '@/public/The Row_ICSC_1.jpg'
import theRowIcsc2Image from '@/public/The Row_ICSC_2.jpg'
import theRowIcsc3Image from '@/public/The Row_ICSC_3.jpg'
import block2LeasePlanImage from '@/public/Block 2 Lease Plan_2026.11.16.jpg'
import FilmGallery from '@/components/updates/2026-12/FilmGallery'
import abiaImage from '@/public/ABIA.png'
import samsungPlantTaylorImage from '@/public/Samsung Plant Taylor.png'
import spaceXTerafabImage from '@/public/SpaceX Terafab Official Rendering.jpg'
import submarketImage from '@/public/Submarket.jpg'
import austinSupplyDemandImage from '@/public/market/austin-supply-demand.jpg'
import texasManufacturingImage from '@/public/market/texas-manufacturing-build-out.jpg'
import texasRankImage from '@/public/market/texas-vs-other-states.jpg'
import Image from 'next/image'
import teslaOptimusImage from '@/public/Tesla Optimus.jpg'

const DEC_2026_MARKET_SECTIONS: CompanySection[] = [
  {
    heading: 'Multifamily Fundamentals',
    cards: [
      {
        title: 'Absorption Is Outrunning New Supply',
        emoji: '📈',
        paragraphs: [
          'CoStar shows Austin renters absorbed 7,167 more units than were delivered over the past four quarters (4Q25 to 3Q26), lifting occupancy 267 bps year over year to 88.4%. In 3Q26 alone, 7,133 units were absorbed against 5,214 delivered.',
          'Asking rent was $1,561 per unit in 3Q26, roughly flat with $1,566 a year earlier, and MMG expects rents to turn positive in 2027.',
          'The pipeline is shrinking: Cushman & Wakefield counts 13,543 units under construction, down 32% year over year. Del Via is leasing in this market at about $1,676 per unit.',
        ],
        images: [{ src: submarketImage, alt: 'Austin submarket map' }],
      },
    ],
  },
  {
    heading: 'Semiconductor and Advanced Manufacturing',
    cards: [
      {
        title: 'Samsung Taylor Starts Trial Runs Of Tesla AI5 Chips',
        emoji: '🧪',
        paragraphs: [
          "In mid-September 2026, Seoul Economic Daily reported that Samsung had started trial production of Tesla's AI5 chips at its Taylor fab, with the plant running at close to 30% utilization. That is the latest public update.",
          'Samsung plans to finish mass-production verification by year-end and begin full-scale supply in 2027. That would move the Taylor campus from construction into a running fab with a growing local workforce.',
          'At an October 15 event near the site, Samsung said it would break ground on a second Taylor fab by year-end, about 1.5 times the size of the first, with production targeted for 2030.',
        ],
        images: [{ src: samsungPlantTaylorImage, alt: 'Samsung Plant Taylor' }],
      },
      {
        title: 'Tesla Starts A Larger Optimus Factory At Giga Texas',
        emoji: '🤖',
        paragraphs: [
          "On Tesla's Q3 2026 earnings call (October 21), the CFO said Tesla has started building an Optimus humanoid-robot factory in Austin, with much higher output than the Fremont line. Tesla did not give a capacity or an opening date.",
          'Site watchers on X put the building at about 7 million SF, built toward Tesla\'s target of up to 10 million robots a year, with first output in 2027; Tesla has not confirmed these figures.',
          'By late November, crews were setting the foundations for the Giga Presses that will make Optimus parts (Tesla Oracle, Nov. 27). Giga Texas sits across SH 130 from The Row, about 2 miles away, and remains the largest employer in eastern Travis County.',
        ],
        images: [{ src: teslaOptimusImage, alt: 'Tesla Optimus Robot' }],
      },
      {
        title: "Terafab, Arm And Compal Extend The Region's Tech Manufacturing",
        emoji: '🚀',
        paragraphs: [
          'SpaceX announced Terafab in Grimes County on August 6, 2026: more than $16.8 billion and 3,000 jobs in the first phase, and SpaceX says the full build-out could exceed $100 billion over time. Its construction window opened on December 1, 2026. It is outside the Austin commuter market, but it deepens the Texas chip supply chain.',
          'Closer to home, Arm announced a semiconductor lab at its Austin campus in February 2026 (more than 320 jobs, $71 million), and SpaceX is expanding advanced packaging in Bastrop (more than 400 jobs, $280 million), both backed by Texas Semiconductor Innovation Fund grants.',
          'On December 8, Williamson County approved incentives for Compal\'s Taylor plant (at least $200 million, up to 900 jobs); with its Georgetown server center, Compal has committed to about 1,000 jobs in the Austin area.',
        ],
        images: [{ src: spaceXTerafabImage, alt: 'Official rendering of the SpaceX Terafab campus' }],
      },
    ],
  },
  {
    heading: 'Aviation & Civic Infrastructure',
    cards: [
      {
        title: 'Around AUS: Concourse B, Light Rail And A New Battery Plant',
        emoji: '🛫',
        paragraphs: [
          'Concourse B is the centerpiece of the multi-billion-dollar Journey With AUS program: 26 gates, with 18 for Southwest, 5 for United and 3 common-use domestic gates. The airline agreements that fund it took effect on January 1, 2026. The City lists it in design, with opening in the early 2030s once the South Terminal is removed.',
          'In June 2026 the FAA awarded AUS a $90 million grant for Concourse B, the largest competitive grant in the airport\'s history. Southwest\'s new AUS crew base was set to open in March 2026 with about 985 pilots and flight attendants and to reach about 2,000 employees by mid-2027. The terminal is about 2 miles from The Row.',
          'In November, Austin Transit Partnership began planning a light rail extension to AUS: about three miles of elevated track from a station near East Riverside Drive and SH 71, with environmental review expected to take 9 to 12 months and no new taxes.',
          'Next to the airport, Base Power is building a $265 million, 486,000 SF battery plant at the Met Center business park, with 500 jobs planned.',
        ],
        images: [{ src: abiaImage, alt: 'Austin-Bergstrom International Airport' }],
      },
    ],
  },
]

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
  const items = [
    {
      label: 'Amazon Closings',
      value: '12/15 & 12/30',
      detail: '53 ac (1.0) with the Prosperity refinance, then 25 ac (2.0)',
      status: 'Targeted',
      accent: '#c9973f',
    },
    {
      label: 'Block 1 Repurchase',
      value: '$11.3M',
      detail: '$7.36M Prosperity loan + ~$5M equity',
      status: 'Raising equity',
      accent: '#3f6fa3',
    },
    {
      label: 'Austin Energy Sale',
      value: '~90 days',
      detail: 'to close once price is agreed; final offer received 11/19',
      status: 'Negotiating',
      accent: '#4f8a5b',
    },
    {
      label: 'Del Via Leased',
      value: '84.36%',
      detail: 'Occupied 80.78% as of 12/6; up from 71.33% leased on 8/2',
      status: 'Lease-up',
      accent: '#1d2a44',
      progress: { leased: 84.36, occupied: 80.78 },
    },
  ]

  return (
    <section className="dec-summary" aria-label="Executive summary">
      <header className="dec-summary-head">
        <p className="dec-summary-eyebrow">December 2026 at a glance</p>
        <h2>Two Amazon closings this month; Block 1, Block 2 and Austin Energy follow.</h2>
      </header>
      <div className="dec-summary-grid">
        {items.map(({ accent, detail, label, progress, status, value }) => (
          <div key={label} className="dec-summary-card" style={{ borderTopColor: accent }}>
            <span className="dec-summary-label">{label}</span>
            <div className="dec-summary-value">{value}</div>
            {progress ? (
              <div
                className="dec-summary-bar"
                role="img"
                aria-label={`Leased ${progress.leased}%, occupied ${progress.occupied}%`}
              >
                <span className="dec-summary-bar-leased" style={{ width: `${progress.leased}%` }} />
                <span className="dec-summary-bar-occupied" style={{ width: `${progress.occupied}%` }} />
              </div>
            ) : null}
            <p className="dec-summary-detail">{detail}</p>
            <span className="dec-summary-chip" style={{ color: accent, borderColor: accent }}>
              {status}
            </span>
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

      <div id="land-pipeline" className="scroll-mt-24" />
      <section className="mb-8 sm:mb-10 md:mb-12">
        <h3 className="section-title">Land Pipeline &amp; Closing Timeline</h3>
        <LandPipelineMap />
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
        amazonSectionTitle="Debt After Each Closing"
        debtMapTone="neutral"
        debtMapSequenceContent={<DebtMapStages />}
        showMasterPlanHeading={false}
        austinEnergySubstationText="Austin Energy sent its initial offer package on 10/15 and its final offer package on 11/19. AE calls the final offer a procedural step and has invited further price discussions, which we expect over the next two weeks. Once price is agreed, AE expects to close in about 90 days."
        block2RetailImages={[
          { src: theRowIcsc1Image, alt: 'The Row ICSC 1' },
          { src: theRowIcsc2Image, alt: 'The Row ICSC 2' },
          { src: theRowIcsc3Image, alt: 'The Row ICSC 3' },
        ]}
        block2RetailTitle="Block 2 & Block 1 Retail"
        block2RetailMainImage={{ src: block2LeasePlanImage, alt: 'Block 2 retail lease plan, November 16, 2026' }}
        hideAmazonHero
        hideDebtMapPrimary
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
        additional25AcresLoiText="The Amazon 2.0 (SUS1) documents mirror Amazon 1.0. Closing is targeted for 12/30/2026."
        delViaSummaryLabel="Del Via Lease-Up "
        delViaSummaryText="As of 12/6/2026, Occupied 80.78% | Leased 84.36%; Market Rent: $2.04/sf | $1,676/unit (Yardi Box Score). Leased is up from 71.33% on 8/2/2026."
      />

      <div id="3d-films" className="scroll-mt-24" />
      <section className="mb-8 sm:mb-10 md:mb-12">
        <h3 className="section-title">3D Films: Blocks 2, 7, 3 and 1</h3>
        <FilmGallery />
      </section>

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
        companySectionsOverride={DEC_2026_MARKET_SECTIONS}
        beforeAustinMarketContent={
          <>
            <p className="report-lede market-lede">
              Austin multifamily is past the supply peak: over the past four quarters
              renters absorbed 7,167 more units than were delivered, occupancy reached
              its highest level in three years, and the construction pipeline is
              shrinking. Statewide, Texas leads all 50 states in new manufacturing
              investment, and much of it is chip capacity around Austin.
            </p>

            <div id="key-indicators" className="scroll-mt-24" />
            <h4 className="report-subtitle report-subtitle--compact">Key Indicators</h4>

            <div className="market-indicator-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <KeyIndicatorCard value="88.4%" label="Austin MF occupancy, 3Q26" context="Up 267 bps YoY, incl. lease-up (CoStar)" />
              <KeyIndicatorCard value="+7,167" label="Units absorbed over delivered" context="4Q25 to 3Q26 (CoStar)" />
              <KeyIndicatorCard value="13,543" label="Units under construction" context="Down 32% YoY (Cushman & Wakefield)" />
              <KeyIndicatorCard value="#1" label="Texas among 50 states" context="$192.9B new manufacturing investment since 2021" />
              <KeyIndicatorCard value="15,100" label="Austin jobs added, 12 mo. to Sep 2026" context="Unemployment 3.7% (Opportunity Austin)" />
              <KeyIndicatorCard value="26 gates" label="AUS Concourse B" context="$90M FAA grant (June 2026); in design" />
            </div>

            <h4 className="report-subtitle mt-8">Austin Supply and Demand</h4>
            <figure className="market-figure">
              <Image
                src={austinSupplyDemandImage}
                alt="Austin multifamily net delivered and absorbed units by quarter with occupancy, 3Q23 to 3Q26, and the last five quarters"
                sizes="(min-width: 1280px) 1080px, (min-width: 1024px) 75vw, 100vw"
                className="h-auto w-full"
                loading="lazy"
              />
              <figcaption>Source: CoStar, Austin market, all classes, 3Q23 to 3Q26. Occupancy includes lease-up; rent is monthly asking per unit; units are net.</figcaption>
            </figure>

            <h4 className="report-subtitle">Texas Manufacturing Build-Out</h4>
            <figure className="market-figure">
              <Image
                src={texasManufacturingImage}
                alt="Map of new Texas manufacturing plants since 2021 with jobs, plants and announced investment by status and sector"
                sizes="(min-width: 1280px) 1080px, (min-width: 1024px) 75vw, 100vw"
                className="h-auto w-full"
                loading="lazy"
              />
              <figcaption>Source: US Factory Map new-plant tracker, Nov. 11, 2026; SpaceX Terafab counted at SpaceX&apos;s $100B (Nov. 12, 2026; tracker $16.8B); others as labelled.</figcaption>
            </figure>

            <h4 className="report-subtitle">Texas vs. Other States</h4>
            <figure className="market-figure">
              <Image
                src={texasRankImage}
                alt="Texas ranks first of 50 states for new manufacturing investment since 2021; top 15 states table"
                sizes="(min-width: 1280px) 1080px, (min-width: 1024px) 75vw, 100vw"
                className="h-auto w-full"
                loading="lazy"
              />
              <figcaption>Source: US Factory Map new-plant tracker, Nov. 11, 2026, all states; Terafab at SpaceX&apos;s $100B.</figcaption>
            </figure>
            <p className="market-source-note">
              Sources: CoStar Austin market, all classes (3Q26); Cushman &amp; Wakefield
              Austin Multifamily MarketBeat Q3 2026; MMG Austin Q3 2026 Market Report;
              US Factory Map new-plant tracker (Nov. 11, 2026); Opportunity Austin Monthly Economic
              Indicators (Nov. 12, 2026); Seoul Economic Daily (Sep. 16, 2026); Tesla
              Q3 2026 earnings call (Oct. 21, 2026); Tesla Oracle (Nov. 27, 2026); Grimes
              County / KXXV (Dec. 2026); City of Austin, Journey With AUS; Southwest
              Airlines; Austin Business Journal, Statesman, KXAN and Williamson County
              (Oct.–Dec. 2026); posts on X by Giga Texas site watchers; Office of the
              Texas Governor. Distances are straight-line from
              The Row. Checked against the latest public reports on Dec. 9, 2026.
            </p>
          </>
        }
      />
    </>
  )
}
