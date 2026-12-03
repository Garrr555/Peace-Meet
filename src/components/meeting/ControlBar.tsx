import {
  Check,
  Copy,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  Users,
  Video,
  VideoOff,
} from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

interface IControlBar {
  roomId: string | undefined;
  audioEnabled: boolean | null;
  videoEnabled: boolean | null;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
  onToggleChat: () => void;
  onToggleParticipants: () => void;
  isChatOpen: boolean;
  isParticipantsOpen: boolean;
  unreadCount: number;
  participantCount: number;
  isHost: boolean;
  onLeave: () => void;
  onEndMeeting: () => void;
}

const ControlBar = ({
  audioEnabled,
  isChatOpen,
  isHost,
  isParticipantsOpen,
  onEndMeeting,
  onLeave,
  onToggleAudio,
  onToggleChat,
  onToggleParticipants,
  onToggleVideo,
  participantCount,
  roomId,
  unreadCount,
  videoEnabled,
}: IControlBar) => {
  const [copied, setCopied] = useState(false);

  const copyMeetingId = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Meeting link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full bg-primary-hover backdrop-blur-md px-6 py-4 flex items-center justify-between z-40 shadow-lg shadow-slate-200/50">
      {/* Left Info / Copy Link */}
      <div className="hidden sm:flex items-center gap-3">
        <span className="text-xs font-medium text-primary-light font-mono tracking-wider">
          Id: {roomId}
        </span>
        <button
          onClick={copyMeetingId}
          className="p-2 rounded-xl bg-primary-light hover:bg-slate-200 border border-slate-300 text-slate-700 hover:text-slate-900 flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-all"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copied ? "Copied" : "Copy Link"}</span>
        </button>
      </div>

      {/* Center Controls */}
      <div className="flex items-center gap-3 mx-auto sm:mx-0">
        {/* Audio Toggle */}
        <button
          onClick={onToggleAudio}
          className={`p-3.5 rounded-2xl transition-all cursor-pointer border 
                ${
                  audioEnabled
                    ? "bg-primary-light hover:bg-slate-200 text-slate-800 border-slate-300 shadow-xs"
                    : "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200 shadow-xs"
                }`}
          title={audioEnabled ? "Mute Microphone" : "Unmute Microphone"}
        >
          {audioEnabled ? (
            <Mic className="w-5 h-5" />
          ) : (
            <MicOff className="w-5 h-5" />
          )}
        </button>

        {/* Video Toggle */}
        <button
          onClick={onToggleVideo}
          className={`p-3.5 rounded-2xl transition-all cursor-pointer border 
                ${
                  videoEnabled
                    ? "bg-primary-light hover:bg-slate-200 text-slate-800 border-slate-300 shadow-xs"
                    : "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200 shadow-xs"
                }`}
          title={videoEnabled ? "Turn Off Camera" : "Trn On Camera"}
        >
          {videoEnabled ? (
            <Video className="w-5 h-5" />
          ) : (
            <VideoOff className="w-5 h-5" />
          )}
        </button>

        {/* Chat Toggle */}
        <button
          onClick={onToggleChat}
          className={`relative  p-3.5 rounded-2xl transition-all cursor-pointer border 
                ${
                  isChatOpen
                    ? "bg-primary hover:bg-primary-hover text-primary-light border-primary-border shadow-xs"
                    : "bg-primary-light hover:bg-slate-200 text-slate-800 border-slate-300 shadow-xs"
                }`}
          title={"Toggle In-Meeting Chat"}
        >
          <MessageSquare className="w-5 h-5" />
          {unreadCount > 0 && !isChatOpen && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Participants Toggle */}
        <button
          onClick={onToggleParticipants}
          className={`relative p-3.5 rounded-2xl transition-all cursor-pointer border 
                ${
                  isParticipantsOpen
                    ? "bg-primary hover:bg-primary-hover text-primary-light border-primary-border shadow-xs"
                    : "bg-primary-light hover:bg-slate-200 text-slate-800 border-slate-300 shadow-xs"
                }`}
          title={"Toggle Participants List"}
        >
          <Users className="w-5 h-5" />

          <span className="absolute -top-1 -right-1 bg-slate-200 text-slate-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-slate-300">
            {participantCount}
          </span>
        </button>

        {/* Leave / End Meeting Button */}
        {isHost ? (
          <button
            onClick={onEndMeeting}
            className="p-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/25 transition-all cursor-pointer border border-red-500 ml-2 font-medium text-xs flex items-center gap-1.5"
            title="End Meeting for All"
          >
            <PhoneOff className="w-5 h-5" />
            <span className="hidden md:inline">End Meeting</span>
          </button>
        ) : (
          <button
            onClick={onLeave}
            className="p-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/25 transition-all cursor-pointer border border-red-500 ml-2 font-medium text-xs flex items-center gap-1.5"
            title="LeaveMeeting"
          >
            <PhoneOff className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Right Placeholder */}
      <div className="hidden sm:block w-32 text-right">
        <span className="font-medium text-slate-400">MeetUp Room</span>
      </div>
    </footer>
  );
};

export default ControlBar;
