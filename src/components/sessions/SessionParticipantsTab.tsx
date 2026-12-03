import { Crown, Users } from "lucide-react";
import type { SessionHost, SessionParticipant } from "../../types/type";

interface ISessionParticipantsTab {
  participants: SessionParticipant[];
  host: SessionHost;
}

const SessionParticipantsTab = ({
  participants = [],
  host,
}: ISessionParticipantsTab) => {
  if (participants.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-primary-accent text-sm py-12">
        <Users className="w-8 h-8 mb-2 text-primary-light" />
        <p>No participant logs recorder.</p>
      </div>
    );
  }

  const hostId = host?.id;
  return (
    <div className="space-y-3">
      {participants.map((p, i) => {
        const participantUserId = p.user?.id || p.user;
        const isHost = Boolean(
          hostId &&
          participantUserId &&
          participantUserId.toString() === hostId.toString(),
        );

        return (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-2xl bg-primary-surface border border-primary-light"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-cyan-50 border border-cyan-200 text-primary-blue font-bold flex items-center justify-center text-sm">
                {p.name ? p.name.charAt(0).toUpperCase() : "?"}
              </div>
              <div>
                <span className="text-sm font-semibold text-primary flex items-center gap-1.5">
                  {p.name}
                  {isHost && <Crown className="w-3.5 h-3.5 text-amber-500" />}
                </span>
                {p.user?.email && (
                  <span className="text-xs text-primary-border">
                    {p.user?.email}
                  </span>
                )}
              </div>
            </div>
            <span className="text-xs text-primary-border font-mono">
              Joined:{" "}
              {new Date(p.joinedAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default SessionParticipantsTab;
