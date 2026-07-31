import { NotifCard } from "@/app/ui/NotifCard";
import { auth } from "@/auth";

export default async function Notifications() {
  const session = await auth();
  return (
    <div>
      <NotifCard userId={session.user.id} />
    </div>
  );
}
