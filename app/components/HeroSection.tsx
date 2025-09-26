export default function HeroSection() {
  return (
    <section className="relative overflow-hidden nextjs-gradient">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative container mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-fade-in">
          React Server Components
        </h1>
        <p className="text-2xl md:text-3xl text-white/90 mb-8 max-w-4xl mx-auto animate-slide-up">
          Por que empresas como Vercel, Shopify e Linear migraram para RSC?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div className="metric-card">
            <div className="text-4xl font-bold text-nextjs-gray-800 mb-2">-70%</div>
            <div className="text-nextjs-gray-600">Bundle Size</div>
          </div>
          <div className="metric-card">
            <div className="text-4xl font-bold text-nextjs-gray-800 mb-2">+3x</div>
            <div className="text-nextjs-gray-600">Faster Loading</div>
          </div>
          <div className="metric-card">
            <div className="text-4xl font-bold text-nextjs-gray-800 mb-2">100%</div>
            <div className="text-nextjs-gray-600">SEO Ready</div>
          </div>
        </div>
      </div>
    </section>
  )
}
