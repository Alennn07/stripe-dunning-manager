export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4">
      <main className="w-full max-w-4xl text-center">
        <div className="animate-fade-in">
          <h1 className="mb-6 text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
            Recover 30% of Failed Stripe Payments Automatically
          </h1>
          <p className="mb-12 text-xl leading-relaxed text-zinc-400 sm:text-2xl">
            Stop losing revenue to failed charges. Smart retry logic + automated emails = more money.
          </p>
          <button className="rounded-lg bg-blue-600 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-black">
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
}
