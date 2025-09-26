import { Suspense } from 'react'
import HeroSection from './components/HeroSection'
import PerformanceMetrics from './components/PerformanceMetrics'
import BenefitsSection from './components/BenefitsSection'
import CodeComparison from './components/CodeComparison'
import RealWorldExamples from './components/RealWorldExamples'
import LoadingSpinner from './components/LoadingSpinner'

export default function Home() {
  return (
    <div className="min-h-screen bg-nextjs-gray-50">
      <HeroSection />
      
      <div className="container mx-auto px-4 py-16">
        <Suspense fallback={<LoadingSpinner />}>
          <PerformanceMetrics />
        </Suspense>
        
        <BenefitsSection />
        
        <CodeComparison />
        
        <RealWorldExamples />
      </div>
    </div>
  )
}