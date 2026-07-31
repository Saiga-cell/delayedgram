"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { uploadImage } from "../lib/actions";

export default function AddAvatar({ user, src }) {
  const { data: session, update } = useSession();

  let taskImage;
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState(src); // ✅ local preview so image doesn't disappear

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      taskImage = e.target.files[0];
    }
    console.log(taskImage);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!taskImage) return;

    console.log(taskImage);
    console.log("user.user", user);

    const result = await uploadImage(user, taskImage);

    if (result?.imageURL) {
      await update({ imageURL: result.imageURL });
      setPreview(result.imageURL); // ✅ update preview immediately
    }
    setShowForm(!showForm);
  };

  return (
    <div>
      <button type="button" onClick={() => setShowForm(!showForm)}>
        <Image
          src={preview}
          width={1364}
          height={1036}
          alt="a supabase storage image"
          className="h-40 w-40 rounded-full"
        />
      </button>
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <form onSubmit={handleSubmit} className="flex flex-col">
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <button type="submit">Upload Avatar</button>
            <button type="button" onClick={() => setShowForm(!showForm)}>
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
