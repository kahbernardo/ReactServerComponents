interface PerformanceMetric {
  value: string
  title: string
  description: string
  source: string
}

export async function getPerformanceData(): Promise<PerformanceMetric[]> {
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 500))
  
  return [
    {
      value: "0.8s",
      title: "First Contentful Paint",
      description: "Tempo para primeiro conteúdo visível",
      source: "Lighthouse - RSC vs SPA"
    },
    {
      value: "45KB",
      title: "Bundle Size",
      description: "JavaScript enviado ao cliente",
      source: "Webpack Bundle Analyzer"
    },
    {
      value: "100/100",
      title: "SEO Score",
      description: "Pontuação perfeita no Lighthouse",
      source: "Google Lighthouse"
    },
    {
      value: "1.2s",
      title: "Time to Interactive",
      description: "Tempo até interatividade completa",
      source: "Core Web Vitals"
    }
  ]
}
