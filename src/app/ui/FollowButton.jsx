"use client";

import { useEffect, useState } from "react";
import {
  createFollow,
  createPrivateFollowRequest,
  removeFollow,
  removePrivateFollowRequest,
} from "@/app/lib/actions";
import { checkForRequest, getFollowingByUserId, getIsAccountPrivate } from "../lib/data";

export function FollowButton({ userId, user }) {
  const [isFollowed, setIsFollowed] = useState(false);
  const [requestSent, setRequestSent] = useState(null);

  const handleFollow = async () => {
    const isPrivate = await getIsAccountPrivate(userId);

    if (isPrivate.isPrivate) {
      await createPrivateFollowRequest(userId, user.id, user.username);
    } else {
      await createFollow(userId, user.id);
    }
  };

  const handleUnfollow = async () => {
    await removeFollow(userId, user.id);
  };

  const handleCancelFollowRequest = async () => {
    await removePrivateFollowRequest(user.id, userId);
  };

  async function checkIfFollowed() {
    console.log("followedId.user.id", user.id);
    setIsFollowed(await getFollowingByUserId(user.id, userId));
    setRequestSent(await checkForRequest(user.id, userId));
  }

  useEffect(() => {
    checkIfFollowed();
  }, []);

  return (
    <>
      {isFollowed ? (
        <button
          type="button"
          className="my-3 h-11 w-100 rounded-2xl bg-[#25282d] text-[16px] text-white hover:cursor-pointer"
          onClick={handleUnfollow}
        >
          Unfollow
        </button>
      ) : requestSent !== null ? (
        <button
          type="button"
          className="my-3 h-11 w-100 rounded-2xl bg-[#25282d] text-[16px] text-white hover:cursor-pointer"
          onClick={handleCancelFollowRequest}
        >
          Cancel Request
        </button>
      ) : (
        <button
          type="button"
          className="my-3 h-11 w-100 rounded-2xl bg-[#25282d] text-[16px] text-white hover:cursor-pointer"
          onClick={handleFollow}
        >
          Follow
        </button>
      )}
    </>
  );
}
