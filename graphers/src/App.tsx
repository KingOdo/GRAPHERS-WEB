import './App.css'

  
  export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-950 text-stone-50">
      <header className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10">
        <span className="text-2xl font-bold tracking-tight">Graphers</span>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 sm:px-10">
        <p className="font-medium text-lime-300">Coming soon</p>

        <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight sm:text-7xl">
          Get Creative. Show your work. Get booked. Get hired.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
          Graphers is a home for independent creatives to share their work
          and find paid gigs, and for customers and businesses to book the
          people behind the work.
        </p>
      </main>
    </div>
  )
}
