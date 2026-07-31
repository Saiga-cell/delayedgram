import ConversationList from "@/app/ui/ConversationList";
import { auth } from "@/auth";

export function clientCreation() {}
export default async function Inbox() {
  const session = await auth();
  return <ConversationList user={session.user} />;
}
