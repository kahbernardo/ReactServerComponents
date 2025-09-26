interface Post {
  id: number
  title: string
  excerpt: string
  author: string
  date: string
}

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <h3 className="post-title">{post.title}</h3>
      <p className="post-excerpt">{post.excerpt}</p>
      <div className="post-meta">
        <span className="post-author">Por {post.author}</span>
        <span className="post-date">{post.date}</span>
      </div>
    </article>
  )
}
