import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import CustomFetch from "../config/db";
import VideoGrid from "../components/meeting/VideoGrid";
import { useAuthStore } from "../store/auth.store";
import type { UserType } from "../types/type";
import useWebRTC from "../hooks/useWebRTC";
import ChatPanel from "../components/meeting/ChatPanel";
import { useChat } from "../hooks/useChat";
import ParticipantList from "../components/meeting/ParticipantList";
import ControlBar from "../components/meeting/ControlBar";
import { toast } from "react-toastify";

const MeetingRoom = () => {
  const { meetingId } = useParams();
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const userData: UserType | null = user;
  const userId = Number(user?.id);

  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [meetingTitle, setMeetingTitle] = useState("Instant Meeting");

  useEffect(() => {
    if (!meetingId) return;
    void Promise.all([
      CustomFetch.get(`/meet/${meetingId}`).then(({ data }) => setMeetingTitle(data.meeting.title || "Instant Meeting")),
      CustomFetch.post(`/meet/${meetingId}/join`),
    ]).catch((error) => {
      console.error(error);
      toast.error("Gagal bergabung ke meeting");
      navigate("/dashboard");
    });
    return () => { void CustomFetch.post(`/meet/${meetingId}/leave`).catch(() => undefined); };
  }, [meetingId, navigate]);

  const handleMeetingEnded = useCallback(() => {
    navigate("/dashboard");
  }, [navigate]);

  // Initialize WebRTC
  const {
    localStream,
    audioEnabled,
    remoteUsers,
    videoEnabled,
    toogleAudio,
    toogleVideo,
    endMeeting,
  } = useWebRTC({
    _roomId: meetingId ?? "",
    user: userData,
    onMeetingEnded: handleMeetingEnded,
  });

  console.log(remoteUsers);

  // Initialize Chat
  const { messages, sendMessage, unreadCount, isChatOpen, toggleChat } =
    useChat({ _roomId: meetingId ?? "", user: userData });

  const [isHost, setIsHost] = useState(false);

  useEffect(() => {
    if (!meetingId || !user) return;
    void CustomFetch.get(`/meet/${meetingId}`).then(({ data }) => setIsHost(Number(data.meeting.hostId) === Number(user.id))).catch(() => undefined);
  }, [meetingId, user]);

  const handleLeave = () => {
    toast("You left the meeting");
    navigate("/dashboard");
  };

  const handleEndMeeting = () => {
    void CustomFetch.patch(`/meet/${meetingId}/end`).then(() => {
      endMeeting();
      toast("Meeting ended for all participants");
      navigate("/dashboard");
    }).catch(() => toast.error("Hanya host yang dapat mengakhiri meeting"));
  };

  return (
    <div className="h-screen w-screen bg-primary text-slate-900 flex flex-col overflow-hidden relative font-sans">
      {/* \Top Bar */}
      <header className="w-full bg-primary-hover backdrop-blur-md px-6 py-3 flex items-center justify-between z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <h2 className="text-primary-light font-semibold text-base tracking-tight">
            {meetingTitle} ({meetingId})
          </h2>
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </header>

      {/* Main Content Area (Video Grid + Side Panels) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Video Grid Center */}
        <VideoGrid
          localStream={localStream}
          localUser={userData}
          remoteUsers={remoteUsers}
          audioEnabled={audioEnabled}
          videoEnabled={videoEnabled}
        />

      </div>

      {/* Drawers are viewport-height and overlay the header/control bar. */}
      <ChatPanel
        currentUser={userData}
        isOpen={isChatOpen}
        messages={messages}
        onClose={toggleChat}
        onSendMessage={sendMessage}
      />

      <ParticipantList
        isOpen={isParticipantsOpen}
        onClose={() => setIsParticipantsOpen(false)}
        localUser={userData}
        localAudio={audioEnabled}
        localVideo={videoEnabled}
        remoteUsers={remoteUsers}
        meetingHostId={userId}
      />

      {/* Bottom Floating Control Bar */}
      <ControlBar
        audioEnabled={audioEnabled}
        isChatOpen={isChatOpen}
        isHost={isHost}
        isParticipantsOpen={isParticipantsOpen}
        onEndMeeting={handleEndMeeting}
        onLeave={handleLeave}
        onToggleAudio={toogleAudio}
        onToggleChat={toggleChat}
        onToggleParticipants={() => setIsParticipantsOpen((prev) => !prev)}
        onToggleVideo={toogleVideo}
        participantCount={1 + remoteUsers.length}
        roomId={meetingId || ""}
        unreadCount={unreadCount}
        videoEnabled={videoEnabled}
      />
    </div>
  );
};

export default MeetingRoom;
