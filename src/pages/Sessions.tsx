import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import type { DummySession } from "../types/type";
import EmptySessions from "../components/sessions/EmptySessions";
import SessionCard from "../components/sessions/SessionCard";
import { dummySessions } from "../assets/asset";
import SessionDetailModal from "../components/sessions/SessionDetailModal";

const Sessions = () => {
  const navigate = useNavigate();
  const [sessions] = useState<DummySession[]>(dummySessions);
  const [selectedSession, setSelectedSession] = useState<DummySession | null>(
    null,
  );

  const openSessionDetails = (sessionId: number | string) => {
    const session = sessions.find(
      (s) => s.id === sessionId || s.meetingId === sessionId,
    );
    if (session) {
      setSelectedSession(session);
    }
  };
  return (
    <main className="flex flex-col items-start justify-center h-[90vh] overflow-y-auto mx-20 gap-5">
      <div>
        <Link
          to={"/dashboard"}
          className="flex items-center text-sm gap-1 mb-4 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} /> Go to Dashboard
        </Link>
        <div className="mb-8">
          <h1 className="text-3xl font-medium tracking-tight text-slate-900">
            Meeting sessions.
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review your past and active meeting history, participant logs, and
            chat transcripts.
          </p>
        </div>
      </div>

      {/* Sessions Grid / Empty State */}
      {sessions.length === 0 ? (
        <EmptySessions />
      ) : (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onOpenDetails={openSessionDetails}
              onRejoin={(meetingId) => navigate(`/meeting/${meetingId}`)}
            />
          ))}
        </div>
      )}

      {/* Session Detail Modal */}
      <SessionDetailModal
        onClose={() => setSelectedSession(null)}
        session={selectedSession}
      />
    </main>
  );
};

export default Sessions;
