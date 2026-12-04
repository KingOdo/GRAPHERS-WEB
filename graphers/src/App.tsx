import { useEffect, useState } from 'react'

const slides = [
  {
    file: 'Grapherslogo.png',
    alt: 'Graphers logo',
    fit: 'object-contain p-4',
  },
  {
    file: 'img.png',
    alt: 'A hairstylist and photographer preparing a model for a shoot',
    fit: 'object-cover object-right',
  },
]

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (isPaused) return

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 2000)

    return () => window.clearInterval(timer)
  }, [isPaused])

  return (
    <div className="flex min-h-screen flex-col bg-stone-950 text-stone-50">
      <header className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10">
        <span className="text-2xl font-bold tracking-tight">Graphers</span>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-12 sm:px-10 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          <div>
            <p className="font-medium text-lime-300">Coming soon</p>

            <h1 className="mt-4 text-4xl leading-none font-bold tracking-tight sm:text-6xl">
              Get Creative. Show your work. Get booked. Get hired.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
              Graphers is a home for independent creatives to share their work
              and find paid gigs, and for customers and businesses to book the
              people behind the work.
            </p>
          </div>

          <section
            aria-label="Graphers image carousel"
            className="relative aspect-[4/3] w-full max-w-[320px] overflow-hidden rounded-2xl border border-stone-800 bg-[#0b0b0b]"
          >
            {slides.map((slide, index) => (
              <img
                key={slide.file}
                src={`${import.meta.env.BASE_URL}images/${slide.file}`}
                alt={slide.alt}
                aria-hidden={index !== activeSlide}
                className={`absolute inset-0 h-full w-full motion-safe:transition-opacity motion-safe:duration-300 ${slide.fit} ${
                  index === activeSlide ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}

            <button
              type="button"
              onClick={() => setIsPaused((current) => !current)}
              className="absolute right-2 bottom-2 rounded-md bg-stone-950/90 px-3 py-1.5 text-xs text-white focus-visible:outline-2 focus-visible:outline-lime-300"
            >
              {isPaused ? 'Play' : 'Pause'}
            </button>
          </section>
        </div>

        <p className="mt-10 border-t border-stone-800 pt-6 leading-7 text-stone-300">
          Find and book local creatives, from bakers and barbers to stylists
          and photographers. Hiring for an event? Build your crew on Graphers.
        </p>
      </main>
    </div>
  )
}