'use client'

import Image from 'next/image'
import { useState } from 'react'

import baseMap from '@/public/The Row Land Base_2026.03.jpg'
import { DEBT_SHAPES } from './debtMapShapes'
import { MAP_HEIGHT, MAP_WIDTH } from './landPipelineShapes'

type Layer = { key: keyof typeof DEBT_SHAPES; fill: string; opacity: number; label?: string }

type Lender = {
  name: string
  amount: string
  note: string
  color: string
  status?: 'paid' | 'new'
}

type Stage = {
  key: string
  step: string
  title: string
  date: string
  layers: Layer[]
  lenders: Lender[]
  pins: { x: number; y: number; text: string; sub: string; color: string }[]
}

const COLORS = {
  infra: '#8b8f96',
  th: '#e8a37c',
  amzl1: '#7fb3c2',
  amzl1i: '#2f6e86',
  amzl2: '#b4a6d6',
  amzl2i: '#6a54a0',
  pros: '#d9bd7a',
  heb: '#5d8cc0',
}

const BASE_LAYERS: Layer[] = [
  { key: 'gray', fill: COLORS.infra, opacity: 0.75, label: 'Existing infrastructure' },
  { key: 'th', fill: COLORS.th, opacity: 0.5, label: 'Texas Heritage collateral' },
]

const AMZL1: Layer[] = [
  { key: 'amzl1', fill: COLORS.amzl1, opacity: 0.6, label: 'Sold to Amazon (1.0)' },
  { key: 'amzl1i', fill: COLORS.amzl1i, opacity: 0.85, label: 'Amazon 1.0 infrastructure' },
]

const AMZL2: Layer[] = [
  { key: 'amzl2', fill: COLORS.amzl2, opacity: 0.6, label: 'Sold to Amazon (2.0)' },
  { key: 'amzl2i', fill: COLORS.amzl2i, opacity: 0.85, label: 'Amazon 2.0 infrastructure' },
]

const TEXAS_HERITAGE: Lender = {
  name: 'Texas Heritage',
  amount: '$13.98M',
  note: 'Two loans ($8.69M + $5.29M); extension to 6/30/2027 approved 12/9',
  color: COLORS.th,
}

// Amounts: Closing Statement_Amazon & Prosperity_261209.xlsx (tabs Prosperity Summary and
// Closing Cash Summary). Texas Heritage is not in that workbook; its loan amounts are from the bank.
const STAGES: Stage[] = [
  {
    key: 's1',
    step: '1',
    title: 'After Amazon 1.0',
    date: '12/15/2026',
    layers: [
      ...BASE_LAYERS,
      ...AMZL1,
      { key: 'pros1', fill: COLORS.pros, opacity: 0.55, label: 'Prosperity collateral' },
    ],
    lenders: [
      {
        name: 'Prosperity',
        amount: '$11.61M',
        note: 'Refinanced at closing; 209.2 ac of collateral ($1.27/SF)',
        color: COLORS.pros,
      },
      TEXAS_HERITAGE,
      {
        name: 'Paid off from sale proceeds',
        amount: '$23.05M',
        note: 'Texas Partners Bank (P9) $9.11M, Huntington (P10) $5.59M, Real International $6.10M + $2.25M accrual',
        color: '#9ca3af',
        status: 'paid',
      },
    ],
    pins: [
      { x: 1560, y: 1000, text: 'Prosperity $11.61M', sub: '209.2 ac', color: COLORS.pros },
      { x: 525, y: 713, text: 'Amazon 1.0', sub: '52.78 ac sold', color: COLORS.amzl1i },
    ],
  },
  {
    key: 's2',
    step: '2',
    title: 'After Amazon 2.0',
    date: '12/30/2026',
    layers: [
      ...BASE_LAYERS,
      ...AMZL1,
      ...AMZL2,
      { key: 'pros2', fill: COLORS.pros, opacity: 0.55, label: 'Prosperity collateral' },
    ],
    lenders: [
      {
        name: 'Prosperity',
        amount: '$8.11M',
        note: '$3.50M release payment (250% of par) on 25.22 ac; 184.0 ac remain ($1.01/SF)',
        color: COLORS.pros,
      },
      {
        name: 'Prosperity infrastructure line',
        amount: '$7.50M',
        note: 'Undrawn at closing; draws of $3.0M, $2.5M and $2.0M planned 6/2027, 9/2027 and 12/2027',
        color: COLORS.amzl2i,
      },
      TEXAS_HERITAGE,
    ],
    pins: [
      { x: 1560, y: 1000, text: 'Prosperity $8.11M', sub: '184.0 ac', color: COLORS.pros },
      { x: 1125, y: 763, text: 'Amazon 2.0', sub: '25.22 ac sold', color: COLORS.amzl2i },
    ],
  },
  {
    key: 's3',
    step: '3',
    title: 'After Block 1 repurchase',
    date: 'Est. 12/31/2026',
    layers: [
      ...BASE_LAYERS,
      ...AMZL1,
      ...AMZL2,
      { key: 'pros2', fill: COLORS.pros, opacity: 0.55, label: 'Prosperity collateral' },
      { key: 'heb', fill: COLORS.heb, opacity: 0.55, label: 'Block 1 (HEB) repurchase' },
    ],
    lenders: [
      {
        name: 'Prosperity: Block 1 advance',
        amount: '$7.36M',
        note: 'Plus a $2.2M revolving line for master planning, architect and engineering',
        color: COLORS.heb,
        status: 'new',
      },
      {
        name: 'Prosperity: existing loan',
        amount: '$8.11M',
        note: 'Plus the $7.5M infrastructure line; total Prosperity commitment $25.17M',
        color: COLORS.pros,
      },
      TEXAS_HERITAGE,
    ],
    pins: [
      { x: 313, y: 263, text: 'Block 1 $7.36M', sub: '+ $2.2M line', color: COLORS.heb },
      { x: 1560, y: 1000, text: 'Prosperity $8.11M', sub: '+ $7.5M infra line', color: COLORS.pros },
    ],
  },
]

const TH_PIN = { x: 862, y: 200, text: 'Texas Heritage $13.98M', sub: 'ext. to 6/30/2027', color: COLORS.th }

export default function DebtMapStages() {
  const [index, setIndex] = useState(0)
  const stage = STAGES[index]
  const legend = stage.layers.filter((l) => l.label)

  return (
    <div className="debt-stages">
      <div className="debt-tabs" role="tablist" aria-label="Debt after each closing">
        {STAGES.map((s, i) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`debt-tab${i === index ? ' is-active' : ''}`}
            onClick={() => setIndex(i)}
          >
            <span className="debt-tab-step">{s.step}</span>
            <span className="debt-tab-text">
              <span className="debt-tab-title">{s.title}</span>
              <span className="debt-tab-date">{s.date}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="debt-body" role="tabpanel">
        <div className="debt-map">
          <Image
            src={baseMap}
            alt={`The Row debt map, ${stage.title.toLowerCase()}`}
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, 100vw"
            className="land-map-base"
            placeholder="blur"
          />
          <svg
            className="land-map-overlay"
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {stage.layers.map((l) => (
              <path
                key={`${stage.key}-${l.key}`}
                d={DEBT_SHAPES[l.key]}
                fill={l.fill}
                fillOpacity={l.opacity}
                fillRule="evenodd"
                stroke={l.fill}
                strokeWidth={2}
                className="debt-layer"
              />
            ))}
          </svg>
          {[TH_PIN, ...stage.pins].map((p) => (
            <div
              key={`${stage.key}-${p.text}`}
              className="land-map-pin debt-pin"
              style={{
                left: `${(p.x / MAP_WIDTH) * 100}%`,
                top: `${(p.y / MAP_HEIGHT) * 100}%`,
                borderColor: p.color,
              }}
            >
              <span className="land-map-pin-acres">{p.text}</span>
              <span className="land-map-pin-name">{p.sub}</span>
            </div>
          ))}
        </div>

        <aside className="debt-side">
          <ul className="debt-lenders">
            {stage.lenders.map((l) => (
              <li key={l.name} className={l.status ? `is-${l.status}` : undefined}>
                <span className="debt-lender-swatch" style={{ background: l.color }} aria-hidden="true" />
                <span className="debt-lender-name">
                  {l.name}
                  {l.status === 'new' ? <em className="debt-tag">New</em> : null}
                  {l.status === 'paid' ? <em className="debt-tag debt-tag--paid">Paid off</em> : null}
                </span>
                <span className="debt-lender-amount">{l.amount}</span>
                <span className="debt-lender-note">{l.note}</span>
              </li>
            ))}
          </ul>
          <ul className="debt-legend" aria-label="Map legend">
            {legend.map((l) => (
              <li key={l.key}>
                <span style={{ background: l.fill, opacity: Math.min(1, l.opacity + 0.25) }} aria-hidden="true" />
                {l.label}
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <p className="land-3d-footnote">
        Illustrative. Amounts from the 12/9/2026 closing statement (Prosperity Summary and Closing Cash
        Summary), except Texas Heritage (loan amounts). Amazon 2.0 shown at the 12/30 target date.
        Collateral outlines traced from the October 2025 KFM debt maps.
      </p>
    </div>
  )
}
