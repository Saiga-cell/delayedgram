import { SetPrivate } from "@/app/ui/SetPrivate";
import { auth } from "@/auth";

export default async function Settings() {
  const session = await auth();

  return (
    <div className="flex flex-col gap-3">
      <p>Settings</p>
      <SetPrivate user={session.user} />
    </div>
  );
}
