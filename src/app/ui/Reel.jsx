/** biome-ignore-all lint/a11y/useMediaCaption: <explanation> */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getAllPosts, getComments } from "@/app/lib/actions";
import { GetCommentIcon, GetShareIcon } from "@/app/ui/Icons";
import { LikePost } from "@/app/ui/Like";

export function Reeler(user) {
  const [postsWithComments, setPostsWithComments] = useState([]);
  async function getAllPostsWithComments() {
    const posts = await getAllPosts();

    const postsWithData = await Promise.all(
      posts.map(async (post) => {
        const comments = await getComments(post.id);
        return { ...post, comments };
      })
    );
    setPostsWithComments(postsWithData);
  }

  useEffect(() => {
    getAllPostsWithComments();
  }, []);

  console.log(postsWithComments);
  return (
    <>
      {postsWithComments?.map((item) => (
        <>
          {item.isVideo && (
            <div key={item.id} className="flex h-175 w-120 flex-col bg-black">
              {console.log(item)}
              {item.isVideo ? (
                <div className="relative flex h-150 w-120 items-center bg-black">
                  <video width={480} height={600} controls className="object-cover">
                    <source src={item.imageURL} type="video/mp4" />
                    Your browser does not support the video tag
                  </video>
                </div>
              ) : (
                <div className="relative h-150 w-120 bg-white">
                  <Image src={item.imageURL} fill alt="Preview of Post by user" />
                </div>
              )}
              <div className="">
                <div className="mx-1 flex h-10 flex-row gap-3">
                  <LikePost postId={item.id} user={user} />
                  <button type="button">
                    <GetCommentIcon />
                  </button>
                  <button type="button">
                    <GetShareIcon />
                  </button>
                </div>
                <div>
                  <p>
                    {/* <Link href={`/profile/${item.user}`}>{`${cmnt.user}: `}</Link> */}
                    {item.caption}
                  </p>
                  <div>
                    {item.comments?.map((cmnt) => (
                      <div key={cmnt.id}>
                        <p>
                          <Link href={`/profile/${cmnt.user}`}>{`${cmnt.user}: `}</Link>
                          {cmnt.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      ))}
    </>
  );
}
