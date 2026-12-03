import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'

interface CarouselProps {
  label: string
  slides: readonly ReactNode[]
  onIndexChange?: (index: number) => void
}

/** Swipeable cards (CSS scroll snap) with previous/next buttons for taps and VoiceOver. */
export function Carousel({ label, slides, onIndexChange }: CarouselProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const goTo = (next: number) => {
    const element = scroller.current
    const clamped = Math.max(0, Math.min(slides.length - 1, next))
    if (element) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      element.scrollTo({
        left: clamped * element.clientWidth,
        behavior: reduce ? 'auto' : 'smooth',
      })
    }
    setIndex(clamped)
    onIndexChange?.(clamped)
  }

  return (
    <section aria-label={label} aria-roledescription="carousel">
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={(event) => {
          const element = event.currentTarget
          if (element.clientWidth === 0) return
          const next = Math.round(element.scrollLeft / element.clientWidth)
          if (next !== index) {
            setIndex(next)
            onIndexChange?.(next)
          }
        }}
      >
        {slides.map((slide, slideIndex) => (
          <div
            // Slides are static content, so their position is a stable key.
            // oxlint-disable-next-line react/no-array-index-key
            key={slideIndex}
            // The WAI-ARIA carousel pattern: each slide is a labelled group.
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${slides.length}`}
            aria-hidden={slideIndex === index ? undefined : true}
            className="w-full shrink-0 snap-center px-0.5"
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous card"
          className="tap inline-flex items-center justify-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <ChevronLeft aria-hidden="true" size={24} />
        </button>
        <output aria-live="polite" className="font-semibold tabular-nums">
          {index + 1} / {slides.length}
        </output>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === slides.length - 1}
          aria-label="Next card"
          className="tap inline-flex items-center justify-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <ChevronRight aria-hidden="true" size={24} />
        </button>
      </div>
    </section>
  )
}
