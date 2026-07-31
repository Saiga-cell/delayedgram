"use client";

import Image from "next/image";
import Link from "next/link";
// import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { authenticate } from "@/app/lib/actions";

export default function LoginForm() {
  // const searchParams = useSearchParams();
  // const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);
  return (
    <>
      <div className="w-2/3 justify-items-center">
        <div className="w-full p-15">
          <Image src="/icons/logo.svg" width={80} height={80} alt="something logo" />
        </div>
        <div className="w-110">
          <h1 className="text-center text-3xl">See everyday moments from your close friends</h1>
          <Image src="/assets/hero.png" width={1647} height={1362} alt="something logo" />
        </div>
      </div>
      <div className="w-1/2 content-center bg-[#1f1e21]">
        <form action={formAction} className="flex flex-col justify-self-center">
          <h2 className="my-2 text-2xl">Log in to instagram</h2>
          <label htmlFor="username" className="my-1">
            Username:
          </label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Username"
            className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
          />
          <label htmlFor="password" className="my-1">
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
          />
          <button type="submit" className="my-8 h-12 w-120 rounded-3xl bg-[#0064df]">
            Login
          </button>
          <Link href="/signup">
            <button
              type="submit"
              className="h-12 w-120 rounded-3xl border border-[#0064df] bg-[#1f1e21]"
            >
              Create new account
            </button>
          </Link>
          {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
        </form>
      </div>
    </>
  );
}
