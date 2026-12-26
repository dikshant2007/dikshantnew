'use client'

import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

/**
 * Elias demo: sample author, books, and self-writing letter.
 *
 * Note: The original demo.tsx pasted into the prompt was truncated inside the
 * embedded base64 `PORTRAIT_SRC` string, so the portrait is omitted here
 * (pass a transparent waist-up cut-out via the `portrait` prop when ready).
 * Load Inter (900), Figtree (300–600), and IBM Plex Mono (400) via
 * `next/font/google` or a stylesheet if you want the exact editorial typefaces.
 */

const DEMO_PROPS: EliasProps = {
  brand: { name: 'Elias', href: '#top' },
  navLinks: {
    left: [
      { label: 'About', href: '#about', active: true },
      { label: 'Books', href: '#books' }
    ],
    right: [
      { label: 'Essays', href: '#essays' },
      { label: 'Journal', href: '#journal' }
    ]
  },
  navCta: { label: 'Contact', href: '#contact' },
  navStatus: { label: 'Writing', detail: 'Book IV · Autumn' },
  name: { first: 'Elias', last: 'Monroe' },
  intro: {
    roles: ['Author', 'Essayist', 'Speaker'],
    headline: ['Quiet books for', 'a noisy decade.'],
    description:
      'Notes on attention, deliberate living, and the small daily rituals that shape a long creative life.'
  },
  books: [
    {
      label: 'The Latest Book',
      title: 'A More Intentional Life',
      coverLines: ['A More', 'Intentional', 'Life'],
      topics: ['Habits', 'Clarity'],
      art: 'sunrise',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
      chapter: 'Chapter one',
      chapterTitle: 'First Light',
      text: 'The day begins long before the inbox opens. Protect the first quiet hour and the rest follows.'
    },
    {
      label: 'Bestseller',
      title: 'Deep Work, Light Life',
      coverLines: ['Deep Work,', 'Light Life'],
      topics: ['Focus', 'Craft'],
      art: 'lamp',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#6f9679' },
      chapter: 'Chapter one',
      chapterTitle: 'One Lamp',
      text: 'Close every door you do not need today. A single warm pool of light is enough to finish the page.'
    },
    {
      label: 'Essays',
      title: 'Notes on Being Here',
      coverLines: ['Notes on', 'Being Here'],
      topics: ['Presence', 'Travel'],
      art: 'path',
      colors: { cover: '#e2daf0', type: '#171412', spine: '#9a8bc4' },
      chapter: 'Chapter one',
      chapterTitle: 'The Long Walk',
      text: 'Leave the map folded inside your coat pocket and learn the shape of a neighborhood on foot.'
    },
    {
      label: 'Handbook',
      title: 'Small Days, Long Life',
      coverLines: ['Small Days,', 'Long Life'],
      topics: ['Time', 'Ritual'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#7ea8c4' },
      chapter: 'Chapter one',
      chapterTitle: 'Marking Time',
      text: 'Years are only ordinary Tuesdays kept in a neat stack. Treat one small day with care.'
    }
  ],
  bookCard: {
    href: '#books',
    open: 'Open',
    close: 'Close and show the next book',
    folio: '01'
  },
  letter: {
    eyebrow: 'Letter to tomorrow',
    greeting: 'Dear tomorrow,',
    stamp: 'Sealed',
    postmark: 'Open',
    seal: 'EM',
    sealing: 'Sealing for',
    counter: 'Letter',
    messages: [
      'Protect an hour of silence before the world asks for your attention.',
      'Write the honest paragraph first; polish the clever one later.',
      'Take the long walk home even when the shorter street is open.',
      'Leave something unfinished on the desk so morning has a place to start.'
    ]
  },
  socialLinks: [
    { label: 'Newsletter', href: 'https://example.com' },
    { label: 'Instagram', href: 'https://example.com' },
    { label: 'Goodreads', href: 'https://example.com' }
  ]
}

export default function EliasAuthorHeroDemo() {
  return <Elias {...DEMO_PROPS} />
}
