import { useNavigate, useParams } from "react-router";
import { dummyMeetingDetails } from "../assets/asset";
import { useCallback, useState } from "react";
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

  const isHost = true;

  const handleLeave = () => {
    toast("You left the meeting");
    navigate("/dashboard");
  };

  const handleEndMeeting = () => {
    endMeeting();
    toast("Meeting ended for all participants");
    navigate("/dashboard");
  };

  return (
    <div className="h-screen w-screen bg-slate-100 text-slate-900 flex flex-col overflow-hidden relative font-sans">
      {/* \Top Bar */}
      <header className="w-full bg-white/90 backdrop-blur-md px-6 py-3 border-b border-slate-200 flex items-center justify-between z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-semibold text-slate-900 tracking-tight">
            {dummyMeetingDetails.title} (
            {meetingId || dummyMeetingDetails.meetingId})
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

        {/* In-Meeting Chat Drawer */}
        <ChatPanel
          currentUser={userData}
          isOpen={isChatOpen}
          messages={messages}
          onClose={toggleChat}
          onSendMessage={sendMessage}
        />

        {/* Participants Drawer */}
        <ParticipantList
          isOpen={isParticipantsOpen}
          onClose={() => setIsParticipantsOpen(false)}
          localUser={userData}
          localAudio={audioEnabled}
          localVideo={videoEnabled}
          remoteUsers={remoteUsers}
          meetingHostId={userId}
        />
      </div>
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
        roomId={meetingId || dummyMeetingDetails.meetingId}
        unreadCount={unreadCount}
        videoEnabled={videoEnabled}
      />
    </div>
  );
};

export default MeetingRoom;
