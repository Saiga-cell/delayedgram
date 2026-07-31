import Link from "next/link";
import { auth } from "@/auth";
import { updateUser } from "../lib/actions";

export default async function EditForm() {
  const session = await auth();

  const updateUserWithId = updateUser.bind(null, Number(session.user.id));
  return (
    <div>
      <h1 className="mb-4 text-left text-2xl">Edit Info</h1>
      <form action={updateUserWithId} className="flex w-100 flex-col">
        <label htmlFor="firstName" className="my-1 text-[20px]">
          First Name:
        </label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          placeholder="First Name"
          defaultValue={session.user.firstName}
          className="login-input"
        />
        <label htmlFor="lastName" className="my-1 text-[20px]">
          Last Name:
        </label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          placeholder="Last Name"
          defaultValue={session.user.lastName}
          className="login-input"
        />
        <label htmlFor="username" className="my-1 text-[20px]">
          Username:
        </label>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Username"
          defaultValue={session.user.username}
          className="login-input"
        />
        <label htmlFor="email" className="my-1 text-[20px]">
          Email:
        </label>
        <input
          type="text"
          id="email"
          name="email"
          placeholder="Email"
          defaultValue={session.user.email}
          className="login-input"
        />
        <label htmlFor="password" className="my-1 text-[20px]">
          Password:
        </label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Password"
          className="login-input"
        />
        <label htmlFor="confirmPassword" className="my-1 text-[20px]">
          Confirm Password:
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="login-input"
        />
        <button
          type="submit"
          className="my-4 h-11 w-130 rounded-2xl bg-blue-400 text-[16px] hover:cursor-pointer"
        >
          Submit
        </button>
        <Link href={`/profile/${session.user.username}`}>
          <button
            type="button"
            className="my-3 h-11 w-130 rounded-2xl border border-white text-[16px] text-white hover:cursor-pointer"
          >
            Back
          </button>
        </Link>
      </form>
    </div>
  );
}
