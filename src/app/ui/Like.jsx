import { useEffect, useState } from "react";
import { getLikesByPostId, likePost } from "../lib/actions";
import { GetHeartIcon } from "./Icons";

export function LikePost({ postId, user }) {
  const [likes, setLikes] = useState(null);

  async function handleLikePost() {
    await likePost(postId, user.user.username);
  }
  async function getPostLikes() {
    setLikes(await getLikesByPostId(postId));
  }
  useEffect(() => {
    getPostLikes();
  });
  return (
    <div className="flex flex-row items-center gap-1.5">
      <button
        type="button"
        onClick={() => {
          handleLikePost();
          getPostLikes();
        }}
      >
        <GetHeartIcon />
      </button>
      <p>{likes}</p>
    </div>
  );
}
