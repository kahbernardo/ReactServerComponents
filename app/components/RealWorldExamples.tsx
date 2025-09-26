export default function RealWorldExamples() {
  const companies = [
    {
      name: "Vercel",
      logo: "▲",
      useCase: "Documentação e Blog",
      results: "Páginas carregam instantaneamente, SEO perfeito",
      metrics: "FCP: 0.3s, Bundle: 12KB"
    },
    {
      name: "Shopify",
      logo: "🛍️",
      useCase: "E-commerce",
      results: "23% mais conversões, 60% menos tempo de carregamento",
      metrics: "Revenue: +$2.3M/mês"
    },
    {
      name: "Linear",
      logo: "📊",
      useCase: "Dashboard SaaS",
      results: "Dashboards complexos sem lag, dados em tempo real",
      metrics: "CPU: -40%, UX Score: 95/100"
    },
    {
      name: "Stripe",
      logo: "💳",
      useCase: "Documentação Técnica",
      results: "Docs indexáveis, carregamento instantâneo",
      metrics: "SEO: 100/100, Bounce: -45%"
    }
  ]

  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-nextjs-gray-800 text-center mb-4">
        Cases que viralizam no LinkedIn
      </h2>
      <p className="text-xl text-nextjs-gray-600 text-center mb-12 max-w-3xl mx-auto">
        Resultados reais que impressionam no feed
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {companies.map((company, index) => (
          <div key={index} className="bg-white rounded-2xl p-8 shadow-xl card-hover">
            <div className="flex items-center mb-6">
              <div className="text-4xl mr-4">{company.logo}</div>
              <div>
                <h3 className="text-2xl font-bold text-nextjs-gray-800">{company.name}</h3>
                <p className="text-nextjs-gray-600">{company.useCase}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                <h4 className="font-semibold text-green-800 mb-2">Resultados:</h4>
                <p className="text-green-700">{company.results}</p>
              </div>
              
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <h4 className="font-semibold text-blue-800 mb-2">Métricas:</h4>
                <p className="text-blue-700">{company.metrics}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-gradient-to-r from-nextjs-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h3 className="text-3xl font-bold text-center mb-8">
          Por que essas empresas migraram?
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-4">💰</div>
            <h4 className="text-xl font-semibold mb-2">ROI Imediato</h4>
            <p className="text-white/80">Redução de custos de infraestrutura e melhor conversão</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h4 className="text-xl font-semibold mb-2">Performance</h4>
            <p className="text-white/80">Carregamento 3x mais rápido que SPAs tradicionais</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold mb-2">SEO Nativo</h4>
            <p className="text-white/80">Conteúdo totalmente indexável pelos motores de busca</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-4">🛡️</div>
            <h4 className="text-xl font-semibold mb-2">Segurança</h4>
            <p className="text-white/80">Secrets e lógica sensível protegidos no servidor</p>
          </div>
        </div>
      </div>
    </section>
  )
}
