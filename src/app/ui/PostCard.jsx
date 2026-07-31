"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { findPosts, getComments, postComment } from "../lib/actions";

export function PostCard({ profileId, loggedUser }) {
  const [posts, setPosts] = useState();
  const [selectedPost, setSelectedPost] = useState(null);
  const [comment, setComment] = useState("");
  const [commentList, setCommentList] = useState([]);

  async function getPosts() {
    setPosts(await findPosts(profileId));
  }
  useEffect(() => {
    console.log(loggedUser);
    getPosts();
    if (selectedPost) {
      loadComments();
    }
  }, [selectedPost]);

  const handleCommentPost = async (e) => {
    e.preventDefault();
    if (!selectedPost?.id || !comment.trim()) return;

    await postComment(Number(selectedPost.id), loggedUser.username, comment.trim());
    setComment("");
    loadComments();
    // continue adding comment to post through server actions
    // pass on the props for user data for who commented and id to comment.
  };
  async function loadComments() {
    setCommentList(await getComments(selectedPost?.id));
  }

  return (
    <div>
      <div className="grid w-300 grid-cols-5">
        {posts?.map((item) => (
          <div key={item.id} className="relative h-60 w-60">
            <button
              type="button"
              className="bg-none hover:bg-gray-700"
              onClick={() => {
                setSelectedPost(item);
              }}
            >
              <Image
                src={item.imageURL}
                fill
                alt="Post Card with img preview"
                className="object-cover"
              />
            </button>
          </div>
        ))}
      </div>
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50">
          <div className="absolute top-0 right-0 p-5">
            <button
              type="button"
              className="text-2xl"
              onClick={() => {
                setSelectedPost(null);
                setCommentList([]);
              }}
            >
              X
            </button>
          </div>
          <div className="flex h-210 flex-row bg-[#1f1e21]">
            <div className="relative h-210 w-140">
              <Image
                src={selectedPost.imageURL}
                fill
                alt="a Visual of the postcard"
                className="object-cover"
              />
            </div>
            <div className="grid h-full w-140 grid-rows-[75px_1fr_50px]">
              <h1 className="text-2xl">
                {`${selectedPost.userId}`}
                {`: ${selectedPost.caption}`}
              </h1>
              <div>
                <div>
                  {commentList?.map((item) => (
                    <div key={item.id}>
                      <p>
                        <Link href={`/profile/${item.user}`}>{`${item.user}`}</Link>
                        {`: ${item.content}`}
                      </p>
                    </div>
                  ))}
                </div>
                <hr className="mt-31 bg-white" />
              </div>
              <form onSubmit={handleCommentPost} className="m-2 p-2">
                <input
                  type="text"
                  placeholder="Add a Comment"
                  className="w-120"
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                  }}
                />
                <button type="submit" className="mx-2">
                  Post
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
