import { Reeler } from "@/app/ui/Reel";
import { auth } from "@/auth";

export default async function ReelsPage() {
  const session = await auth();

  return (
    <div className="">
      <h1 className="text-3xl">Reels</h1>
      <div className="mt-20 ml-110 w-120 bg-black">
        <Reeler user={session.user} />
      </div>
    </div>
  );
}
