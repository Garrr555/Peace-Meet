import { useCallback, useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";
import type { DummyInitialChatMessage, UserType } from "../types/type";

interface IUseChat { _roomId: string; user: UserType | null; }

export const useChat = ({ _roomId, user }: IUseChat) => {
  const [messages, setMessages] = useState<DummyInitialChatMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isChatOpen, setIsChatopen] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const isChatOpenRef = useRef(false);

  useEffect(() => {
    if (!_roomId || !user) return;
    const token = document.cookie.match(/(?:^|; )token=([^;]+)/)?.[1] ?? "";
    const socket = io(import.meta.env.VITE_SOCKET_URI, { auth: { token, name: user.name } });
    socketRef.current = socket;
    socket.on("chat-message", (message: { text: string; senderId: number; senderName: string; timestamp: string }) => {
      setMessages((current) => [...current, { id: `${message.senderId}-${message.timestamp}`, text: message.text, senderId: String(message.senderId), senderName: message.senderName, time: new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
      if (!isChatOpenRef.current) setUnreadCount((count) => count + 1);
    });
    socket.emit("join-chat", _roomId);
    return () => { socket.emit("leave-room"); socket.disconnect(); socketRef.current = null; };
  }, [_roomId, user]);

  const sendMessage = useCallback((text: string) => {
    if (text.trim() && user) socketRef.current?.emit("chat-message", { text: text.trim() });
  }, [user]);

  const toggleChat = useCallback(() => setIsChatopen((prev) => {
    const next = !prev;
    isChatOpenRef.current = next;
    if (next) setUnreadCount(0);
    return next;
  }), []);

  return { messages, sendMessage, unreadCount, isChatOpen, toggleChat };
};
