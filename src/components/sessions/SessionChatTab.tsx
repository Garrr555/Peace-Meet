import { MessageSquare } from "lucide-react";
import type { SessionMessage } from "../../types/type";

interface ISessionChatTab {
  messages: SessionMessage[];
}

const SessionChatTab = ({ messages = [] }: ISessionChatTab) => {
  if (messages.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-primary-accent text-sm py-12">
        <MessageSquare className="w-8 h-8 mb-2 text-primary-light" />
        <p>No chat messages were recorded in this meeting session.</p>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {messages.map((msg, i) => (
        <div
          key={i}
          className="bg-primary-surface p-3.5 rounded-2xl border border-primary-light"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-primary-hover">
              {msg.senderName}
            </span>
            <span className="text-[10px] text-primary-border">
              {new Date(msg.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <p className="text-sm text-primary font-normal leading-relaxed">
            {msg.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SessionChatTab;
