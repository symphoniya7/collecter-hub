import PostCard from "../components/PostCard";
import { mockPosts } from "../data/mockPosts";

export default function Feed() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      {mockPosts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}