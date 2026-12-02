import { useCallback, useState } from "react";
import type { DummyInitialChatMessage, UserType } from "../types/type";
import { dummyInitialChatMessages } from "../assets/asset";

interface IUseChat {
  _roomId: string;
  user: UserType | null;
}

export const useChat = ({ _roomId, user }: IUseChat) => {
  const [messages, setMessages] = useState<DummyInitialChatMessage[]>(
    dummyInitialChatMessages,
  );
  const [unreadCount, setUnreadCount] = useState(0);
  const [isChatOpen, setIsChatopen] = useState(false);

  const sendMessage = useCallback(
    (text: string | "") => {
      if (!text.trim() || !user) {
        return;
      }

      const message = {
        id: Date.now().toString(),
        text: text.trim(),
        senderName: user?.name || user?.lastName || "You",
        senderId: String(user.ID),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, message]);
    },
    [user],
  );

  const toggleChat = useCallback(() => {
    setIsChatopen((prev) => {
      if (!prev) {
        setUnreadCount(0);
      }

      return !prev;
    });
  }, []);

  return {
    messages,
    sendMessage,
    unreadCount,
    isChatOpen,
    toggleChat,
  };
};
