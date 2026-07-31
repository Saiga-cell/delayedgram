import Image from "next/image";
import Link from "next/link";
import { auth, signOut } from "@/auth";
import { CreatePost } from "./Create";

import { GetHeartIcon, GetHomeIcon, GetMessagesIcon, GetReelsIcon, GetSearchIcon } from "./Icons";

export default async function NavBar() {
  const session = await auth();
  return (
    <div className="grid grid-rows-[100px_1fr_50px] p-5">
      <Link href="/">
        <Image
          src="/icons/logo-white.svg"
          width={800}
          height={800}
          alt="an icon that represents the company logo."
          className="h-7 w-7"
        />
      </Link>
      <ul className="flex flex-col justify-center gap-6">
        <li>
          <Link href="/posts">
            <GetHomeIcon />
          </Link>
        </li>
        <li>
          <Link href="/reels">
            <GetReelsIcon />
          </Link>
        </li>
        <li>
          <Link href="/inbox">
            <GetMessagesIcon />
          </Link>
        </li>
        <li>
          <Link href="/search">
            <GetSearchIcon />
          </Link>
        </li>
        <li>
          <Link href="/notifications">
            <GetHeartIcon />
          </Link>
        </li>
        <li>
          <CreatePost userId={session.user.id} username={session.user.username} />
        </li>
        <li>
          <Link href={`/profile/${session.user.username}`}>
            <Image
              src="/icons/account.svg"
              width={800}
              height={800}
              alt="hero visual"
              className="h-7 w-7"
            />
          </Link>
        </li>
      </ul>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
        className=""
      >
        <button type="submit">
          <Image
            src="/icons/logout.svg"
            width={800}
            height={800}
            alt="logout icon"
            className="h-7 w-7"
          />
        </button>
      </form>
    </div>
  );
}
