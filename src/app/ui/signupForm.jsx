import Link from "next/link";
import { createUser } from "../lib/actions";

export function SignUpForm() {
  return (
    <form action={createUser} className="flex flex-col">
      <h2 className="my-2 text-2xl">Sign up to instagram</h2>
      <label htmlFor="firstName" className="my-1">
        First Name:
      </label>
      <input
        type="text"
        id="firstName"
        name="firstName"
        placeholder="First Name"
        required
        className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
      />
      <label htmlFor="lastName" className="my-1">
        Last Name:
      </label>
      <input
        type="text"
        id="lastName"
        name="lastName"
        placeholder="Last name"
        className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
      />
      <label htmlFor="username" className="my-1">
        Username:
      </label>
      <input
        type="text"
        id="username"
        name="username"
        placeholder="Username"
        required
        className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
      />
      <label htmlFor="email" className="my-1">
        Email:
      </label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Email"
        required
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
        required
        className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
      />
      <label htmlFor="confirmPassword" className="my-1">
        Confirm Password:
      </label>
      <input
        type="password"
        id="confirmPassword"
        name="confirmPassword"
        placeholder="Confirm Password"
        required
        className="my-3 h-12 w-120 rounded-2xl border border-white bg-[#1f1e21] p-3"
      />
      <button type="submit" className="my-8 h-12 w-120 rounded-3xl bg-[#0064df]">
        Signup
      </button>
      <Link href="/">
        <button type="button" className="h-12 w-120 rounded-3xl border border-white bg-[#1f1e21]">
          I already have an account
        </button>
      </Link>
    </form>
  );
}
