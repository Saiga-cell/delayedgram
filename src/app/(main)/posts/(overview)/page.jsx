import { Poster } from "@/app/ui/Poster";
import { auth } from "@/auth";

export default async function PostsPage() {
  const session = await auth();

  return (
    <div className="">
      <h1 className="text-3xl">Posts</h1>
      <div className="mt-20 ml-110 w-120 bg-black">
        <Poster user={session.user} />
      </div>
    </div>
  );
}
