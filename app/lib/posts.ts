interface Post {
  id: number
  title: string
  excerpt: string
  author: string
  date: string
}

// Simula uma chamada para API ou banco de dados
export async function getPosts(): Promise<Post[]> {
  // Simula delay de rede
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const posts: Post[] = [
    {
      id: 1,
      title: "Introdução ao React Server Components",
      excerpt: "Aprenda como os React Server Components revolucionam a forma como construímos aplicações React modernas.",
      author: "João Silva",
      date: "15 de Dezembro, 2024"
    },
    {
      id: 2,
      title: "Next.js 14 e App Router",
      excerpt: "Explore as novas funcionalidades do Next.js 14 e como o App Router melhora a experiência de desenvolvimento.",
      author: "Maria Santos",
      date: "12 de Dezembro, 2024"
    },
    {
      id: 3,
      title: "Performance com RSC",
      excerpt: "Descubra como os Server Components podem melhorar significativamente a performance da sua aplicação.",
      author: "Pedro Costa",
      date: "10 de Dezembro, 2024"
    },
    {
      id: 4,
      title: "Hidratação e Interatividade",
      excerpt: "Entenda a diferença entre Server e Client Components e quando usar cada um.",
      author: "Ana Oliveira",
      date: "8 de Dezembro, 2024"
    },
    {
      id: 5,
      title: "Migração para RSC",
      excerpt: "Guia prático para migrar sua aplicação React existente para usar Server Components.",
      author: "Carlos Lima",
      date: "5 de Dezembro, 2024"
    },
    {
      id: 6,
      title: "Debugging Server Components",
      excerpt: "Técnicas e ferramentas para debugar aplicações que usam React Server Components.",
      author: "Lucia Ferreira",
      date: "3 de Dezembro, 2024"
    }
  ]

  return posts
}
