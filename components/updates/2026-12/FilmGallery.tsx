'use client'

import Image, { type StaticImageData } from 'next/image'
import { useState } from 'react'

import block1OptionAPoster from '@/public/films/block1-option-a-day-poster.jpg'
import block1FiveHundredPoster from '@/public/films/block1-500-unit-day-poster.jpg'
import block2Poster from '@/public/films/block2-day-poster.jpg'
import block3Poster from '@/public/films/block3-day-poster.jpg'
import block7Poster from '@/public/films/block7-day-poster.jpg'

type Film = {
  key: string
  block: string
  title: string
  detail: string
  basis: string
  poster: StaticImageData
  video: string
  page: string
}

// Films are served from the published Block 2, Blocks 7 & 3 and Block 1 film pages.
const FILMS: Film[] = [
  {
    key: 'block2',
    block: 'Block 2',
    title: 'Block 2 Retail',
    detail: 'Shovel-ready retail on Canvas Lane, next to Del Via.',
    basis: 'Modelled from the 100% CD set (1/28/2026); the pad building is a concept design.',
    poster: block2Poster,
    video: 'https://the-row-block2-presentation.vercel.app/assets/video/block2-film-day.mp4',
    page: 'https://the-row-block2-presentation.vercel.app/film',
  },
  {
    key: 'block7',
    block: 'Block 7',
    title: 'Block 7: Multifamily, AC Hotel & Retail',
    detail: '7A and 7B multifamily, the AC Hotel and retail G and H.',
    basis: 'Davies schematic design, DLR Group and Chioco 50% DD; site plan SP-2025-0061C (approved 5/11/2026).',
    poster: block7Poster,
    video: 'https://the-row-blocks-7-3-presentation.vercel.app/assets/video/the-row-b7-film-day.mp4',
    page: 'https://the-row-blocks-7-3-presentation.vercel.app/film',
  },
  {
    key: 'block3',
    block: 'Block 3',
    title: 'Block 3 Retail',
    detail: 'Retail buildings A to F along Foundry Ave, with Block 7 retail.',
    basis: 'Chioco 50% DD; site plan SP-2025-0065C (approved 4/21/2026).',
    poster: block3Poster,
    video: 'https://the-row-blocks-7-3-presentation.vercel.app/assets/video/the-row-b3-film-day.mp4',
    page: 'https://the-row-blocks-7-3-presentation.vercel.app/film',
  },
  {
    key: 'block1a',
    block: 'Block 1',
    title: 'Block 1 Option A (with hotel)',
    detail: '402 units, a 120-key hotel, fitness, fuel and C-store, pads A to C.',
    basis: 'Concept massing after Hip Hop Design Studio Option A (12/2/2026); preliminary.',
    poster: block1OptionAPoster,
    video: 'https://the-row-block-1-presentation.vercel.app/assets/video/row-b1-film-day-final.mp4',
    page: 'https://the-row-block-1-presentation.vercel.app/film',
  },
  {
    key: 'block1b',
    block: 'Block 1',
    title: 'Block 1 500-Unit Option',
    detail: '500 units, fitness, fuel and C-store, pads A to C; no hotel.',
    basis: 'Concept massing after Hip Hop Design Studio (12/2/2026); preliminary.',
    poster: block1FiveHundredPoster,
    video: 'https://the-row-block-1-presentation.vercel.app/assets/video/row-b1r3-film-day-final.mp4',
    page: 'https://the-row-block-1-presentation.vercel.app/film',
  },
]

function FilmCard({ film, featured }: { film: Film; featured?: boolean }) {
  const [playing, setPlaying] = useState(false)

  return (
    <article className={`film-card${featured ? ' film-card--featured' : ''}`}>
      <div className="film-frame">
        {playing ? (
          <video
            src={film.video}
            poster={film.poster.src}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="film-video"
          />
        ) : (
          <button
            type="button"
            className="film-play"
            onClick={() => setPlaying(true)}
            aria-label={`Play the ${film.title} 3D film`}
          >
            <Image
              src={film.poster}
              alt=""
              sizes={featured ? '(min-width: 1024px) 1080px, 100vw' : '(min-width: 1024px) 540px, 100vw'}
              className="film-poster"
              placeholder="blur"
            />
            <span className="film-play-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
              </svg>
            </span>
            <span className="film-badge">{film.block}</span>
          </button>
        )}
      </div>
      <div className="film-copy">
        <h5>{film.title}</h5>
        <p>{film.detail}</p>
        <p className="film-basis">
          {film.basis}{' '}
          <a href={film.page} target="_blank" rel="noopener noreferrer">
            Day and evening versions
          </a>
        </p>
      </div>
    </article>
  )
}

export default function FilmGallery() {
  const [first, ...rest] = FILMS
  return (
    <div className="film-gallery">
      <FilmCard film={first} featured />
      <div className="film-grid">
        {rest.map((film) => (
          <FilmCard key={film.key} film={film} />
        ))}
      </div>
      <p className="film-note">
        Rendered from Presidium&apos;s 3D model of The Row. Interiors, people, cars and furniture are
        illustrative and no tenant signage is shown. Block 1 films are concept massing, not a design.
      </p>
    </div>
  )
}
