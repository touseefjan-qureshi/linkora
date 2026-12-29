import React from 'react'
type HeroProp = {
  onGetStarted:()=>void
}
function Hero({onGetStarted}:HeroProp) {
  return (
    <>
      <section className="flex min-h-[75vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">Conversations made simple.</h1>
      <p className='max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg'>Connect with people. Chat anytime.</p>
      <button onClick={onGetStarted} className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700">Get Started</button>
      <span className="text-sm font-medium tracking-wide text-gray-400">
  Simple. Fast. Connected.
</span>
    </section>
    </>
  )
}

export default Hero
