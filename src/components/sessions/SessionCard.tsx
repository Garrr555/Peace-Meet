import { Calendar, MessageSquare, Users } from "lucide-react";
import type { DummySession } from "../../types/type";

interface ISessionCard {
  session: DummySession;
  onOpenDetails?: (sessionId: number | string) => void;
  onRejoin?: (meetingId: string) => void | Promise<void>;
}

const SessionCard = ({ onOpenDetails, onRejoin, session }: ISessionCard) => {
  const isEnded = session.status === "ended";
  return (
    <div className="bg-primary-surface/70 backdrop-blur-lg rounded-3xl p-6 transition-all flex flex-col justify-between space-y-5 border border-slate-100/60 shadow-xs">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-primary-border font-medium bg-primary-accent/5 px-2.5 py-1 rounded-md">
            ID: {session.meetingId}
          </span>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
              isEnded
                ? "bg-primary-border/5 text-primary-border"
                : "bg-emerald-500/5 text-emerald-500"
            }`}
          >
            <span
              className={`size-1.25 rounded-full ${
                isEnded ? "bg-slate-400" : "bg-emerald-500"
              }`}
            />
            {isEnded ? "Ended" : "Active"}
          </span>
        </div>
        <h3 className="text-xl font-medium text-primary-hover truncate">
          {session.title || "Instant Meeting"}
        </h3>

        <p className="text-xs text-primary-border flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {new Date(session.createdAt).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-primary-border/30">
        <div className="flex items-center gap-2 text-xs bg-primary/5 p-2.5 rounded-xl">
          <Users className="w-4 h-4 text-primary-blue" />
          <span>
            <strong className="font-semibold text-primary">
              {session.participants?.length || 0}
            </strong>{" "}
            Participants
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs bg-primary/5 p-2.5 rounded-xl">
          <MessageSquare className="w-4 h-4 text-primary-blue" />
          <span>
            <strong className="font-semibold text-primary">
              {session.messages?.length || 0}
            </strong>{" "}
            Messages
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={() => onOpenDetails?.(session.meetingId)}
          className="w-full bg-primary-border/10 hover:bg-primary-border/20 text-primary font-medium py-2.5 px-4 rounded-full text-xs transition-all cursor-pointer text-center"
        >
          View Details
        </button>
        {!isEnded && (
          <button
            onClick={() => onRejoin?.(session.meetingId)}
            className="w-full bg-primary-blue hover:bg-primary-hover-blue text-white font-medium py-2.5 px-4 rounded-full text-xs transition-all shadow-xs cursor-pointer text-center"
          >
            Re-join
          </button>
        )}
      </div>
    </div>
  );
};

export default SessionCard;
