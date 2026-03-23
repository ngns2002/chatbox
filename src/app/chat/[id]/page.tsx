import Sidebar from "@/components/layout/Sidebar";
import ConversationList from "@/components/layout/ConversationList";
import ChatWindow from "@/components/layout/ChatWindow";
import { conversations } from "@/lib/data";
import { notFound } from "next/navigation";

interface ChatPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChatPage({ params }: ChatPageProps) {
  const { id } = await params;
  const conversation = conversations.find((c) => c.id === id);

  if (!conversation) {
    notFound();
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="w-80 flex-shrink-0">
        <ConversationList />
      </div>
      <main className="flex-1 min-w-0">
        <ChatWindow conversation={conversation} />
      </main>
    </div>
  );
}
