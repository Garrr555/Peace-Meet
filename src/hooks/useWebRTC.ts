import { useEffect, useRef, useState } from "react";
import { dummyRemoteParticipants } from "../assets/asset";
import type { DummyRemoteParticipant, UserType } from "../types/type";
import { toast } from "react-toastify";
import { Camera, CameraOff, Mic, MicOff } from "lucide-react";

interface IUseWebRTC {
  _roomId: string;
  user: UserType | null;
  onMeetingEnded: (message: string) => void;
  _enabled?: boolean;
}

const useWebRTC = ({
  _roomId,
  user,
  onMeetingEnded,
  _enabled = true,
}: IUseWebRTC) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteUsers] = useState<DummyRemoteParticipant[]>(
    dummyRemoteParticipants,
  );
  const [audioEnabled, setAudioEnabled] = useState<boolean | null>(null);
  const [videoEnabled, setVideoEnabled] = useState<boolean | null>(null);

  const localStreamRef = useRef<MediaStream | null>(null);

  // Initialize local camera stream
  useEffect(() => {
    if (!_enabled) return;

    let cancelled = false;

    const initLocalStream = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) return;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        localStreamRef.current = stream;
        setLocalStream(stream);
        setAudioEnabled(true);
        setVideoEnabled(true);
      } catch (error) {
        console.error("Error initializing local stream:", error);
        console.log("Mock WebRTC: Running in camera preview fallback mode.");
      }
    };

    initLocalStream();

    return () => {
      cancelled = true;

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
      }
    };
  }, [_enabled]);

  // Toggle local mic
  const toogleAudio = () => {
    const newState = !audioEnabled;
    setAudioEnabled(newState);

    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) audioTrack.enabled = newState;
    }

    toast(newState ? "Microphone On" : "Microphone muted", {
      icon: newState ? Mic : MicOff,
    });
  };

  // Toggle local camera
  const toogleVideo = () => {
    const newState = !videoEnabled;
    setVideoEnabled(newState);

    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) videoTrack.enabled = newState;
    }

    toast(newState ? "Camera On" : "Camera off", {
      icon: newState ? Camera : CameraOff,
    });
  };

  // End meeting
  const endMeeting = () => {
    onMeetingEnded("Meeting ended");
  };

  return {
    localStream,
    remoteUsers,
    audioEnabled,
    videoEnabled,
    toogleAudio,
    toogleVideo,
    endMeeting,
  };
};

export default useWebRTC;
