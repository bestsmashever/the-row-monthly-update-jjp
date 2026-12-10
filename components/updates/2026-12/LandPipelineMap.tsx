'use client'

import Image from 'next/image'
import { useState } from 'react'

import baseMap from '@/public/The Row Land Base_2026.03.jpg'
import { MAP_HEIGHT, MAP_WIDTH, PARCEL_SHAPES } from './landPipelineShapes'

type Parcel = {
  key: string
  label: string
  shapes: string[]
  acres: string
  status: string
  when: string
  whenNote: string
  color: string
  pin: [number, number]
}

// Dates and figures come from the closing-team, Prosperity and Austin Energy emails (Dec 2026).
const PARCELS: Parcel[] = [
  {
    key: 'amzn1',
    label: 'Amazon 1.0 (DUA4)',
    shapes: PARCEL_SHAPES.amzn1,
    acres: '53',
    status: 'Closing targeted',
    when: '12/15/2026',
    whenNote: 'Closes with the Prosperity refinance',
    color: '#c9973f',
    pin: [525, 713],
  },
  {
    key: 'amzn2',
    label: 'Amazon 2.0 (SUS1)',
    shapes: PARCEL_SHAPES.amzn2,
    acres: '25',
    status: 'Closing targeted',
    when: '12/30/2026',
    whenNote: 'Documents mirror Amazon 1.0',
    color: '#8a5a22',
    pin: [1125, 788],
  },
  {
    key: 'block1',
    label: 'Block 1 (HEB) Repurchase',
    shapes: PARCEL_SHAPES.block1,
    acres: '17',
    status: 'Repurchase planned',
    when: 'After the Amazon closings',
    whenNote: '$11.3M: $7.36M Prosperity loan + ~$5M equity',
    color: '#3f6fa3',
    pin: [313, 288],
  },
  {
    key: 'ae',
    label: 'Austin Energy Substation',
    shapes: [...PARCEL_SHAPES.ae_lot, ...PARCEL_SHAPES.ae_easement],
    acres: '7 + 7 easement',
    status: 'Price negotiation',
    when: '~90 days after price is agreed',
    whenNote: 'Final offer package received 11/19',
    color: '#4f8a5b',
    pin: [1175, 1338],
  },
]

export default function LandPipelineMap() {
  const [active, setActive] = useState<string | null>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const current = active ?? pinned

  const toggle = (key: string) => setPinned((p) => (p === key ? null : key))

  return (
    <div className="land-map">
      <div className="land-map-stage">
        <Image
          src={baseMap}
          alt="The Row overall preliminary plan (KFM, March 2026) with the four land transactions highlighted"
          sizes="(min-width: 1280px) 1080px, (min-width: 1024px) 75vw, 100vw"
          className="land-map-base"
          placeholder="blur"
        />
        <svg
          className="land-map-overlay"
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          preserveAspectRatio="none"
          role="group"
          aria-label="Land transactions"
        >
          {PARCELS.map((p) => {
            const isOn = current === p.key
            const dim = current !== null && !isOn
            return (
              <g
                key={p.key}
                className={`land-map-parcel${isOn ? ' is-active' : ''}${dim ? ' is-dim' : ''}`}
                style={{ color: p.color }}
                onMouseEnter={() => setActive(p.key)}
                onMouseLeave={() => setActive(null)}
                onClick={() => toggle(p.key)}
                tabIndex={0}
                role="button"
                aria-pressed={pinned === p.key}
                aria-label={`${p.label}: ${p.acres} acres, ${p.status}, ${p.when}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(p.key)
                  }
                }}
                onFocus={() => setActive(p.key)}
                onBlur={() => setActive(null)}
              >
                {p.shapes.map((pts, i) => (
                  <polygon key={i} points={pts} />
                ))}
              </g>
            )
          })}
        </svg>
        {PARCELS.map((p) => (
          <div
            key={p.key}
            className={`land-map-pin${current === p.key ? ' is-active' : ''}`}
            style={{
              left: `${(p.pin[0] / MAP_WIDTH) * 100}%`,
              top: `${(p.pin[1] / MAP_HEIGHT) * 100}%`,
              borderColor: p.color,
            }}
            aria-hidden="true"
          >
            <span className="land-map-pin-acres">{p.acres.split(' ')[0]} ac</span>
            <span className="land-map-pin-name">{p.label}</span>
          </div>
        ))}
      </div>

      <ol className="land-timeline" aria-label="Closing timeline">
        {PARCELS.map((p, i) => (
          <li
            key={p.key}
            className={current === p.key ? 'is-active' : undefined}
            onMouseEnter={() => setActive(p.key)}
            onMouseLeave={() => setActive(null)}
          >
            <span className="land-timeline-dot" style={{ background: p.color }} aria-hidden="true">
              {i + 1}
            </span>
            <span className="land-timeline-when">{p.when}</span>
            <span className="land-timeline-what">{p.label}</span>
            <span className="land-timeline-note">{p.whenNote}</span>
          </li>
        ))}
      </ol>

      <div className="land-3d-table-wrap">
        <table className="land-3d-table">
          <caption className="sr-only">Land transactions</caption>
          <thead>
            <tr>
              <th scope="col">Parcel</th>
              <th scope="col">Acres</th>
              <th scope="col">Status</th>
              <th scope="col">Key date / figure</th>
            </tr>
          </thead>
          <tbody>
            {PARCELS.map((p) => (
              <tr
                key={p.key}
                className={current === p.key ? 'is-active' : undefined}
                onMouseEnter={() => setActive(p.key)}
                onMouseLeave={() => setActive(null)}
              >
                <th scope="row">
                  <span className="land-3d-swatch" style={{ background: p.color }} aria-hidden="true" />
                  {p.label}
                </th>
                <td>{p.acres}</td>
                <td>{p.status}</td>
                <td>{p.key === 'block1' ? '$11.3M' : p.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="land-3d-footnote">
        Base map: KFM Velocity Overall Preliminary Plan, sheet 03 (March 2026). Parcel outlines are
        traced for illustration; hover or tap a parcel to highlight it.
      </p>
    </div>
  )
}
