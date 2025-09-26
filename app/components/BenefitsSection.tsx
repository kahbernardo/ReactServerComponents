export default function BenefitsSection() {
  const benefits = [
    {
      icon: "⚡",
      title: "Performance Extrema",
      description: "Redução de 70% no bundle JavaScript. Apenas componentes interativos são hidratados no cliente.",
      metrics: "Bundle: 45KB vs 150KB (SPA)"
    },
    {
      icon: "🚀",
      title: "Carregamento Instantâneo",
      description: "Conteúdo renderizado no servidor chega ao usuário 3x mais rápido que SPAs tradicionais.",
      metrics: "FCP: 0.8s vs 2.1s (SPA)"
    },
    {
      icon: "🔍",
      title: "SEO Nativo",
      description: "Conteúdo totalmente indexável pelos motores de busca, sem necessidade de SSR complexo.",
      metrics: "SEO Score: 100/100"
    },
    {
      icon: "💰",
      title: "Custo Reduzido",
      description: "Menos processamento no cliente = menor uso de CPU e bateria do usuário.",
      metrics: "Economia: 40% CPU"
    },
    {
      icon: "🔒",
      title: "Segurança Aprimorada",
      description: "Chaves de API e lógica sensível ficam no servidor, nunca expostas ao cliente.",
      metrics: "Zero exposição de secrets"
    },
    {
      icon: "📱",
      title: "Mobile First",
      description: "Performance otimizada para dispositivos móveis com conexões lentas.",
      metrics: "3G: 2.1s vs 5.8s (SPA)"
    }
  ]

  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-nextjs-gray-800 text-center mb-4">
        Por que todo mundo está falando de RSC?
      </h2>
      <p className="text-xl text-nextjs-gray-600 text-center mb-12 max-w-3xl mx-auto">
        Dados reais que fazem a diferença no seu LinkedIn
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <div key={index} className="benefit-card card-hover">
            <div className="text-4xl mb-4">{benefit.icon}</div>
            <h3 className="text-2xl font-bold text-nextjs-gray-800 mb-4">
              {benefit.title}
            </h3>
            <p className="text-nextjs-gray-600 mb-4 leading-relaxed">
              {benefit.description}
            </p>
            <div className="bg-nextjs-blue-50 text-nextjs-blue-700 px-3 py-2 rounded-lg text-sm font-semibold">
              {benefit.metrics}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-white rounded-2xl p-8 shadow-2xl">
        <h3 className="text-3xl font-bold text-nextjs-gray-800 text-center mb-8">
          Casos de sucesso que viralizam no LinkedIn
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="border-l-4 border-nextjs-blue-500 pl-6">
              <h4 className="text-xl font-semibold text-nextjs-gray-800 mb-2">
                E-commerce (Shopify)
              </h4>
              <p className="text-nextjs-gray-600">
                Redução de 60% no tempo de carregamento de páginas de produto, 
                resultando em 23% mais conversões.
              </p>
            </div>
            <div className="border-l-4 border-green-500 pl-6">
              <h4 className="text-xl font-semibold text-nextjs-gray-800 mb-2">
                Blog/News (Vercel)
              </h4>
              <p className="text-nextjs-gray-600">
                Páginas de blog carregam instantaneamente, 
                melhorando significativamente a experiência de leitura.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="border-l-4 border-purple-500 pl-6">
              <h4 className="text-xl font-semibold text-nextjs-gray-800 mb-2">
                Dashboard (Linear)
              </h4>
              <p className="text-nextjs-gray-600">
                Dashboards complexos com dados em tempo real 
                sem impacto na performance do cliente.
              </p>
            </div>
            <div className="border-l-4 border-orange-500 pl-6">
              <h4 className="text-xl font-semibold text-nextjs-gray-800 mb-2">
                SaaS (Stripe)
              </h4>
              <p className="text-nextjs-gray-600">
                Documentação técnica renderizada no servidor, 
                garantindo SEO perfeito e carregamento instantâneo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
