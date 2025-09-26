import { getPosts } from '../lib/posts'
import PostCard from './PostCard'

export default async function PostsList() {
  try {
    const posts = await getPosts()
    
    return (
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    )
  } catch (error) {
    return (
      <div className="error">
        <p>Erro ao carregar os posts. Tente novamente mais tarde.</p>
      </div>
    )
  }
}
