import { useState } from "react";
export default function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes);
  const [saved, setSaved] = useState(false);
  return (
    <div className="border rounded-xl p-3">
      <p className="font-bold">{post.user}</p>
     <img src={post.image} alt={post.caption} className="w-full h-48 object-cover rounded my-2"/>
      <p>{post.caption}</p>
      <div className="flex gap-4 mt-2">
        <button onClick={() => setLikes(likes+1)}>❤️ {likes}</button>
        <button onClick={() => setSaved(!saved)}>{saved? "Saved" : "Save"}</button>
      </div>
    </div>
  )
}