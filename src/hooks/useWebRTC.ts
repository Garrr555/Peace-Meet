import { useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";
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
  const [remoteUsers, setRemoteUsers] = useState<DummyRemoteParticipant[]>([]);
  const [audioEnabled, setAudioEnabled] = useState<boolean | null>(null);
  const [videoEnabled, setVideoEnabled] = useState<boolean | null>(null);

  const localStreamRef = useRef<MediaStream | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const peerConnectionsRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const pendingCandidatesRef = useRef<Map<string, RTCIceCandidateInit[]>>(new Map());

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

  useEffect(() => {
    if (!_enabled || !_roomId || !user || !localStream) return;

    const token = document.cookie.match(/(?:^|; )token=([^;]+)/)?.[1] ?? "";
    const socket = io(import.meta.env.VITE_SOCKET_URI, {
      auth: { token, name: user.name },
    });
    socketRef.current = socket;

    const removePeer = (socketId: string) => {
      peerConnectionsRef.current.get(socketId)?.close();
      peerConnectionsRef.current.delete(socketId);
      setRemoteUsers((current) =>
        current.filter((remote) => remote.socketId !== socketId),
      );
    };

    const createPeer = (
      socketId: string,
      userName: string,
      remoteUserId?: string | number,
    ) => {
      // The local socket can be included by the signaling server in room events.
      // It must never be represented as a remote participant.
      if (socketId === socket.id) return null;
      if (remoteUserId !== undefined && Number(remoteUserId) === Number(user.id)) return null;

      const existing = peerConnectionsRef.current.get(socketId);
      if (existing) return existing;
      const peer = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      });
      localStream
        .getTracks()
        .forEach((track) => peer.addTrack(track, localStream));
      peer.onicecandidate = (event) => {
        if (event.candidate)
          socket.emit("ice-candidate", {
            targetSocketId: socketId,
            candidate: event.candidate,
          });
      };
      peer.ontrack = (event) => {
        const stream = event.streams[0] ?? new MediaStream([event.track]);
        setRemoteUsers((current) =>
          current.map((remote) =>
            remote.socketId === socketId
              ? { ...remote, stream }
              : remote,
          ),
        );
      };
      setRemoteUsers((current) =>
      current.some(
        (remote) =>
          remote.socketId === socketId ||
          (remoteUserId !== undefined && Number(remote.userId) === Number(remoteUserId)),
      )
          ? current
          : [
              ...current,
              {
                socketId,
                userId: String(remoteUserId ?? socketId),
                userName,
                stream: null,
                audioEnabled: true,
                videoEnabled: true,
              },
            ],
      );
      peerConnectionsRef.current.set(socketId, peer);
      return peer;
    };

    socket.on(
      "room-users",
      async (users: Array<{ socketId: string; userId: string | number; userName: string }>) => {
        for (const remote of users) {
          const peer = createPeer(remote.socketId, remote.userName, remote.userId);
          if (!peer) continue;
          const offer = await peer.createOffer();
          await peer.setLocalDescription(offer);
          socket.emit("offer", {
            targetSocketId: remote.socketId,
            offer,
            senderUserId: user.id,
            senderUserName: user.name,
          });
        }
      },
    );
    socket.on(
      "user-joined",
      (remote: { socketId: string; userId: string | number; userName: string }) => {
        // The new participant creates the offer from the `room-users` event.
        // Existing participants wait for that offer before creating a peer.
        // This avoids offer collisions when several users join sequentially.
        void remote;
      },
    );
    socket.on(
      "offer",
      async ({
        senderSocketId,
        senderUserId,
        senderUserName,
        offer,
      }: {
        senderSocketId: string;
        senderUserId: string | number;
        senderUserName: string;
        offer: RTCSessionDescriptionInit;
      }) => {
        const peer = createPeer(senderSocketId, senderUserName, senderUserId);
        if (!peer) return;
        await peer.setRemoteDescription(new RTCSessionDescription(offer));
        const pendingCandidates = pendingCandidatesRef.current.get(senderSocketId) ?? [];
        for (const candidate of pendingCandidates) {
          await peer.addIceCandidate(new RTCIceCandidate(candidate));
        }
        pendingCandidatesRef.current.delete(senderSocketId);
        const answer = await peer.createAnswer();
        await peer.setLocalDescription(answer);
        socket.emit("answer", { targetSocketId: senderSocketId, answer });
      },
    );
    socket.on(
      "answer",
      async ({
        senderSocketId,
        answer,
      }: {
        senderSocketId: string;
        answer: RTCSessionDescriptionInit;
      }) => {
        const peer = peerConnectionsRef.current.get(senderSocketId);
        if (peer)
          await peer.setRemoteDescription(new RTCSessionDescription(answer));
      },
    );
    socket.on(
      "ice-candidate",
      async ({
        senderSocketId,
        candidate,
      }: {
        senderSocketId: string;
        candidate: RTCIceCandidateInit;
      }) => {
        const peer = peerConnectionsRef.current.get(senderSocketId);
        if (!peer) return;
        if (peer.remoteDescription) {
          await peer.addIceCandidate(new RTCIceCandidate(candidate));
        } else {
          const pending = pendingCandidatesRef.current.get(senderSocketId) ?? [];
          pending.push(candidate);
          pendingCandidatesRef.current.set(senderSocketId, pending);
        }
      },
    );
    socket.on("user-left", ({ socketId }: { socketId: string }) =>
      removePeer(socketId),
    );
    socket.emit("join-room", _roomId);

    return () => {
      socket.emit("leave-room");
      socket.disconnect();
      peerConnectionsRef.current.forEach((peer) => peer.close());
      peerConnectionsRef.current.clear();
      setRemoteUsers([]);
      socketRef.current = null;
    };
  }, [_enabled, _roomId, user, localStream]);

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
