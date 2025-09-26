export default function CodeComparison() {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-nextjs-gray-800 text-center mb-12">
        Código que impressiona no LinkedIn
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* SPA Tradicional */}
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
            <span className="w-3 h-3 bg-red-500 rounded-full mr-3"></span>
            SPA Tradicional (Problemático)
          </h3>
          <div className="code-block">
            <pre>{`// ❌ Tudo no cliente
function BlogPost({ postId }) {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    // API call no cliente
    fetch(\`/api/posts/\${postId}\`)
      .then(res => res.json())
      .then(data => {
        setPost(data)
        setLoading(false)
      })
  }, [postId])
  
  if (loading) return <Spinner />
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}

// Problemas:
// - Bundle grande (150KB+)
// - Loading state no cliente
// - SEO ruim
// - Hydration delay`}</pre>
          </div>
        </div>
        
        {/* RSC */}
        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
            <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
            React Server Components (Solução)
          </h3>
          <div className="code-block">
            <pre>{`// ✅ Server Component
async function BlogPost({ postId }) {
  // Acesso direto ao banco no servidor
  const post = await db.posts.findById(postId)
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}

// Vantagens:
// - Bundle pequeno (45KB)
// - Sem loading state
// - SEO perfeito
// - Zero hydration delay
// - Acesso direto ao banco
// - Secrets seguros no servidor`}</pre>
          </div>
        </div>
      </div>
      
      <div className="mt-12 linkedin-post">
        <h3 className="text-2xl font-bold text-nextjs-gray-800 mb-6 text-center">
          Números que viralizam no LinkedIn
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">70%</div>
            <div className="text-nextjs-gray-600">Redução no Bundle</div>
            <div className="text-sm text-nextjs-gray-500 mt-2">150KB → 45KB</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-nextjs-blue-600 mb-2">3x</div>
            <div className="text-nextjs-gray-600">Mais Rápido</div>
            <div className="text-sm text-nextjs-gray-500 mt-2">2.1s → 0.8s</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
            <div className="text-nextjs-gray-600">SEO Score</div>
            <div className="text-sm text-nextjs-gray-500 mt-2">Indexação perfeita</div>
          </div>
        </div>
      </div>
    </section>
  )
}
