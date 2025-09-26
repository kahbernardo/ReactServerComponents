import { getPerformanceData } from '../lib/performance'

export default async function PerformanceMetrics() {
  const metrics = await getPerformanceData()
  
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-nextjs-gray-800 text-center mb-12">
        Dados que impressionam no LinkedIn
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card card-hover">
            <div className="text-5xl font-bold text-nextjs-gray-800 mb-4">
              {metric.value}
            </div>
            <div className="text-nextjs-gray-700 text-lg mb-2">
              {metric.title}
            </div>
            <div className="text-nextjs-gray-600 text-sm">
              {metric.description}
            </div>
            <div className="mt-4 text-nextjs-gray-500 text-xs">
              {metric.source}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 linkedin-post">
        <h3 className="text-2xl font-bold text-nextjs-gray-800 mb-6 text-center">
          Comparação que impressiona no LinkedIn
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-green-600">Com RSC</h4>
            <ul className="space-y-2 text-nextjs-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                First Contentful Paint: 0.8s
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Bundle Size: 45KB
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Time to Interactive: 1.2s
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                SEO Score: 100/100
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-red-600">SPA Tradicional</h4>
            <ul className="space-y-2 text-nextjs-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                First Contentful Paint: 2.1s
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Bundle Size: 150KB
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Time to Interactive: 3.5s
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                SEO Score: 60/100
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
