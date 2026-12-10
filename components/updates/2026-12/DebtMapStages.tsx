'use client'

import Image from 'next/image'
import { useState } from 'react'

import baseMap from '@/public/The Row Land Base_2026.03.jpg'
import { DEBT_SHAPES } from './debtMapShapes'
import { MAP_HEIGHT, MAP_WIDTH, PARCEL_SHAPES } from './landPipelineShapes'

const toPath = (polys: string[]) => polys.map((pts) => `M${pts.replace(/ /g, ' L')} Z`).join(' ')

const SHAPES: Record<string, string> = {
  ...DEBT_SHAPES,
  amzl1: toPath(PARCEL_SHAPES.amzn1),
  amzl2: toPath(PARCEL_SHAPES.amzn2),
  heb: toPath(PARCEL_SHAPES.block1),
}

const C = {
  infra: '#6b7280',
  th: '#d9825b',
  amzl1: '#5c97ad',
  amzl1i: '#2f6e86',
  amzl2: '#8f7cc4',
  amzl2i: '#5b4796',
  pros: '#c9973f',
  heb: '#3f6fa3',
}

type Layer = { key: string; color: string; label: string; strong?: boolean }

type Lender = {
  name: string
  amount: string
  lines: string[]
  color: string
  tag?: 'New' | 'Paid off'
}

type Pin = { x: number; y: number; title: string; sub: string; color: string }

type Stage = {
  key: string
  title: string
  date: string
  layers: Layer[]
  lenders: Lender[]
  pins: Pin[]
}

const INFRA: Layer = { key: 'gray', color: C.infra, label: 'Existing infrastructure', strong: true }
const TH_LAYER: Layer = { key: 'th', color: C.th, label: 'Texas Heritage collateral' }
const SOLD_1: Layer[] = [
  { key: 'amzl1', color: C.amzl1, label: 'Sold to Amazon (1.0)' },
  { key: 'amzl1i', color: C.amzl1i, label: 'Amazon 1.0 infrastructure', strong: true },
]
const SOLD_2: Layer[] = [
  { key: 'amzl2', color: C.amzl2, label: 'Sold to Amazon (2.0)' },
  { key: 'amzl2i', color: C.amzl2i, label: 'Amazon 2.0 infrastructure', strong: true },
]

const TEXAS_HERITAGE: Lender = {
  name: 'Texas Heritage',
  amount: '$13.98M',
  lines: ['Two loans: $8.69M + $5.29M', 'Extension to 6/30/2027 approved 12/9'],
  color: C.th,
}

const TH_PIN: Pin = { x: 862, y: 200, title: 'Texas Heritage', sub: '$13.98M', color: C.th }

// Amounts: Closing Statement_Amazon & Prosperity_261209.xlsx, tab Prosperity Summary
// (loan status after Amazon 1.0, after Amazon 2.0 and the $7.5M infrastructure draw, and HEB
// repurchase) and Closing Cash Summary. Texas Heritage is not in that workbook; its loan amounts
// are from the bank.
const STAGES: Stage[] = [
  {
    key: 's1',
    title: 'After Amazon 1.0',
    date: '12/15/2026',
    layers: [{ key: 'pros1', color: C.pros, label: 'Prosperity collateral' }, TH_LAYER, ...SOLD_1, INFRA],
    lenders: [
      {
        name: 'Prosperity',
        amount: '$11.61M',
        lines: ['Refinanced at closing', '209.2 ac of collateral · $1.27/SF'],
        color: C.pros,
      },
      TEXAS_HERITAGE,
      {
        name: 'Paid off at closing',
        amount: '$23.05M',
        lines: ['Texas Partners Bank (P9) $9.11M · Huntington (P10) $5.59M', 'Real International $6.10M + $2.25M accrual'],
        color: '#9ca3af',
        tag: 'Paid off',
      },
    ],
    pins: [
      { x: 1560, y: 1000, title: 'Prosperity', sub: '$11.61M · 209.2 ac', color: C.pros },
      { x: 525, y: 713, title: 'Amazon 1.0', sub: '52.78 ac sold', color: C.amzl1i },
    ],
  },
  {
    key: 's2',
    title: 'After Amazon 2.0',
    date: '12/30/2026',
    layers: [
      { key: 'pros2', color: C.pros, label: 'Prosperity collateral' },
      TH_LAYER,
      ...SOLD_1,
      ...SOLD_2,
      INFRA,
    ],
    lenders: [
      {
        name: 'Prosperity',
        amount: '$15.61M',
        lines: [
          '$11.61M − $3.50M release payment (250% of par) + $7.50M infrastructure advance',
          '184.0 ac of collateral · $1.95/SF',
        ],
        color: C.pros,
      },
      TEXAS_HERITAGE,
      {
        name: 'Amazon 2.0 infrastructure',
        amount: '$7.50M',
        lines: ['Prosperity advance toward the seller share of the Amazon 2.0 infrastructure escrow'],
        color: C.amzl2i,
        tag: 'New',
      },
    ],
    pins: [
      { x: 1560, y: 1000, title: 'Prosperity', sub: '$15.61M · 184.0 ac', color: C.pros },
      { x: 1125, y: 763, title: 'Amazon 2.0', sub: '25.22 ac sold', color: C.amzl2i },
    ],
  },
  {
    key: 's3',
    title: 'After Block 1 repurchase',
    date: 'Est. 12/31/2026',
    layers: [
      { key: 'pros2', color: C.pros, label: 'Prosperity collateral' },
      { key: 'heb', color: C.heb, label: 'Block 1 (HEB) repurchase' },
      TH_LAYER,
      ...SOLD_1,
      ...SOLD_2,
      INFRA,
    ],
    lenders: [
      {
        name: 'Prosperity (total)',
        amount: '$25.17M',
        lines: ['$15.61M + $7.36M Block 1 advance + $2.20M revolving line', '201.3 ac of collateral · $2.87/SF'],
        color: C.pros,
      },
      TEXAS_HERITAGE,
      {
        name: 'Block 1 (HEB)',
        amount: '$9.56M',
        lines: ['$7.36M land advance', '$2.20M line: planning $0.5M, architect $0.7M, engineering $1.0M'],
        color: C.heb,
        tag: 'New',
      },
    ],
    pins: [
      { x: 1560, y: 1000, title: 'Prosperity', sub: '$25.17M total · 201.3 ac', color: C.pros },
      { x: 313, y: 263, title: 'Block 1', sub: '$7.36M + $2.2M line', color: C.heb },
    ],
  },
]

export default function DebtMapStages() {
  const [index, setIndex] = useState(0)
  const stage = STAGES[index]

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
            <span className="debt-tab-step">{i + 1}</span>
            <span className="debt-tab-text">
              <span className="debt-tab-title">{s.title}</span>
              <span className="debt-tab-date">{s.date}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="debt-map" role="tabpanel">
        <div className="debt-map-canvas">
        <Image
          src={baseMap}
          alt={`The Row debt map, ${stage.title.toLowerCase()}`}
          sizes="(min-width: 1280px) 1080px, (min-width: 1024px) 75vw, 100vw"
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
              d={SHAPES[l.key]}
              className={`debt-layer${l.strong ? ' debt-layer--strong' : ''}`}
              style={{ color: l.color }}
              fillRule="evenodd"
            />
          ))}
        </svg>
        {[TH_PIN, ...stage.pins].map((p) => (
          <div
            key={`${stage.key}-${p.title}`}
            className="land-map-pin"
            style={{
              left: `${(p.x / MAP_WIDTH) * 100}%`,
              top: `${(p.y / MAP_HEIGHT) * 100}%`,
              borderColor: p.color,
            }}
          >
            <span className="land-map-pin-acres">{p.title}</span>
            <span className="land-map-pin-name">{p.sub}</span>
          </div>
        ))}
        </div>
        <ul className="debt-legend" aria-label="Map legend">
          {stage.layers.map((l) => (
            <li key={l.key}>
              <span style={{ background: l.color }} aria-hidden="true" />
              {l.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="debt-lenders">
        {stage.lenders.map((l) => (
          <div
            key={`${stage.key}-${l.name}`}
            className={`debt-lender${l.tag === 'Paid off' ? ' is-paid' : ''}`}
            style={{ borderTopColor: l.color }}
          >
            <div className="debt-lender-head">
              <span className="debt-lender-name">{l.name}</span>
              {l.tag ? (
                <span className={`debt-tag${l.tag === 'Paid off' ? ' debt-tag--paid' : ''}`}>{l.tag}</span>
              ) : null}
            </div>
            <div className="debt-lender-amount">{l.amount}</div>
            {l.lines.map((line) => (
              <p key={line} className="debt-lender-note">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <p className="land-3d-footnote">
        Illustrative. Amounts from the 12/9/2026 closing statement (tab Prosperity Summary: loan status
        after each sale, the $7.5M infrastructure draw and the HEB repurchase), except Texas Heritage
        (loan amounts). Amazon 2.0 shown at the 12/30 target date. Collateral outlines traced from the
        October 2025 KFM debt maps.
      </p>
    </div>
  )
}
