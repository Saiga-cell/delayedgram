"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { uploadPost } from "../lib/actions";
import { GetCreateIcon } from "./Icons";

export function CreatePost({ userId, username }) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showCaptionForm, setShowCaptionForm] = useState(false);
  const [previewURL, setPreviewURL] = useState(null);
  const [filesList, setFilesList] = useState([]);
  const [caption, setCaption] = useState("");

  const router = useRouter();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const postImage = e.target.files;
      setFilesList(e.target.files);
      setPreviewURL(URL.createObjectURL(postImage[0]));
      setShowCaptionForm(!showCaptionForm);
      setShowCreateForm(!showCreateForm);

      console.log({ postImage, previewURL });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!filesList) return;
    console.log(userId);
    const result = await uploadPost(userId, username, filesList, caption);

    setShowCaptionForm(!showCaptionForm);
    window.location.reload();
  };
  return (
    <div>
      <button type="button" onClick={() => setShowCreateForm(!showCreateForm)}>
        <GetCreateIcon />
      </button>
      {showCreateForm && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50">
          <div className="absolute top-0 right-0 p-3">
            <button
              type="button"
              className="text-2xl"
              onClick={() => setShowCreateForm(!showCreateForm)}
            >
              X
            </button>
          </div>
          <div>
            <div className="flex justify-center bg-black">
              <h1>Create New Post</h1>
            </div>
            <div className="flex h-150 w-100 flex-col items-center justify-center gap-3 rounded-b-2xl bg-[#222329]">
              <input type="file" accept="image/*,video/*" onChange={handleFileChange} />
            </div>
          </div>
        </div>
      )}
      {showCaptionForm && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50">
          <div className="absolute top-0 right-0 p-3">
            <button
              type="button"
              className="text-2xl"
              onClick={() => setShowCaptionForm(!showCaptionForm)}
            >
              X
            </button>
          </div>
          <div>
            <div className="flex justify-center bg-black">
              <h1>Create New Post</h1>
            </div>
            <div className="flex h-150 w-100 flex-col items-center justify-center gap-3 rounded-b-2xl bg-[#222329]">
              <Image
                src={previewURL}
                width={1364}
                height={1036}
                alt="a post preview"
                className="h-140 w-140 rounded-full"
              />
              <form onSubmit={handleSubmit}>
                <label htmlFor="caption">Caption</label>
                <input
                  type="text"
                  id="caption"
                  name="caption"
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Type caption here if needed"
                />
                <button type="submit" className="bg-blue-400 text-white">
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
