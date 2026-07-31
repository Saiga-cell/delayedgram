import Image from "next/image";
import Link from "next/link";
import {
  getFollowersCountsByUserId,
  getFollowingsCountsByUserId,
  getIsAccountFollowedById,
  getIsAccountPrivate,
  getPostsCountsByUserId,
  getUserById,
} from "@/app/lib/data";
import AddAvatar from "@/app/ui/Avatar";
import { FollowButton } from "@/app/ui/FollowButton";
import { GetSettingsIcon } from "@/app/ui/Icons";
import { PostCard } from "@/app/ui/PostCard";
import { auth } from "@/auth";

export default async function ProfilePage(props) {
  const session = await auth();
  console.log(session.user);

  const params = await props.params;
  const username = params.username;
  let isLoggedUserProfile = false;
  let userProfile = null;
  let counts = null;
  let isPrivate = false;
  let isFollowed = null;

  console.log(username);
  if (session.user.username === username) {
    isLoggedUserProfile = true;
    console.log("logged user profile");
  } else {
    isLoggedUserProfile = false;

    userProfile = await getUserById(username);

    console.log("not logged user");
  }

  async function getCounts(userId) {
    const followers = await getFollowersCountsByUserId(userId);
    const followings = await getFollowingsCountsByUserId(userId);
    const posts = await getPostsCountsByUserId(userId);
    console.log("Number of Posts:", posts);
    return { followers, followings, posts };
  }
  if (isLoggedUserProfile) {
    counts = await getCounts(session.user.id);
  } else {
    isPrivate = await getIsAccountPrivate(userProfile.id);
    isFollowed = await getIsAccountFollowedById(session.user.id, userProfile.id);
    console.log(isFollowed);
    console.log(isPrivate.isPrivate);
    counts = await getCounts(userProfile.id);
  }

  console.log("is it private ? lol", session.user);
  return (
    <>
      {isLoggedUserProfile ? (
        <div className="w-full">
          <div className="flex flex-row items-center justify-center gap-5">
            <AddAvatar
              user={session.user.username}
              src={session.user.imageURL || "/assets/default.png"}
            />
            <div>
              <span className="flex flex-row gap-2">
                <p>{session.user.username}</p>
                <button type="button">
                  <Link href="/settings">
                    <GetSettingsIcon />
                  </Link>
                </button>
              </span>
              <p>{`${session.user.firstName} ${session.user.lastName}`}</p>
              <div className="flex gap-3">
                <p>{counts.posts} Posts</p>
                <p>{counts.followers} Followers</p>
                <p>{counts.followings} Followings</p>
              </div>
              <p>{session.user.Biography}</p>
            </div>
          </div>
          <div className="flex flex-row items-center justify-center gap-5">
            <Link href={`/profile/${username}/edit`}>
              <button
                type="button"
                className="my-3 h-11 w-70 rounded-2xl bg-[#25282d] text-[16px] text-white hover:cursor-pointer"
              >
                Edit
              </button>
            </Link>
            <button
              type="button"
              className="my-3 h-11 w-70 rounded-2xl bg-[#25282d] text-[16px] text-white hover:cursor-pointer"
            >
              Archives
            </button>
          </div>
          <div className="w-full px-10">
            <hr className="my-10 w-full" />
          </div>
          <div className="flex flex-row items-center justify-center">
            <PostCard profileId={session.user.id} loggedUser={session.user} />
          </div>
        </div>
        //Is Profile private if yes hide posts and clicks, show follow button
        // follow button checks if account is private, send request for follow else follow insta as usual
      ) : isPrivate.isPrivate && isFollowed === null ? (
        <div className="w-full">
          <div className="flex flex-row items-center justify-center gap-5">
            <Image
              src={userProfile.imageURL || `/assets/default.png`}
              width={1364}
              height={1036}
              alt="a supabase storage image"
              className="h-40 w-40 rounded-full"
            />
            <div>
              <p>{userProfile.username}</p>
              <p>{`${userProfile.firstName} ${userProfile.lastName}`}</p>
              <div className="flex gap-3">
                <p>{counts.posts} Posts</p>
                <p>{counts.followers} Followers</p>
                <p>{counts.followings} Followings</p>
              </div>
              <p>BIO</p>
            </div>
          </div>
          <div className="flex flex-row items-center justify-center gap-5">
            <FollowButton userId={userProfile.id} user={session.user} />
          </div>
          <div className="w-full px-10">
            <hr className="my-10 w-full" />
          </div>
          <div className="flex flex-row items-center justify-center">
            <p>Profile is Private, Follow to view posts</p>
          </div>
        </div>
      ) : (
        <div className="w-full">
          <div className="flex flex-row items-center justify-center gap-5">
            <Image
              src={userProfile.imageURL || `/assets/default.png`}
              width={1364}
              height={1036}
              alt="a supabase storage image"
              className="h-40 w-40 rounded-full"
            />
            <div>
              <p>{userProfile.username}</p>
              <p>{`${userProfile.firstName} ${userProfile.lastName}`}</p>
              <div className="flex gap-3">
                <p>{counts.posts} Posts</p>
                <p>{counts.followers} Followers</p>
                <p>{counts.followings} Followings</p>
              </div>
              <p>BIO</p>
            </div>
          </div>
          <div className="flex flex-row items-center justify-center gap-5">
            <FollowButton userId={userProfile.id} user={session.user} />
          </div>
          <div className="w-full px-10">
            <hr className="my-10 w-full" />
          </div>
          <div className="flex flex-row items-center justify-center">
            <PostCard profileId={userProfile.id} loggedUser={session.user} />
          </div>
        </div>
      )}
    </>
  );
}
