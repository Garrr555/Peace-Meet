export interface EventType {
  ID: number;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: null | string;
  name: string;
  description: string;
  location: string;
  image: string;
  imageId: string;
  userid: number;
  user: UserType;
  datetime: string;
  listBooking: null;
  private: boolean;
  file: string;
  fileId: string;
  tagId: number | null;
  tag: TagType | null;
  type: string | null;
  count: number | null;
  price: number | null;
  phone: number | null;
  link: string | null;
  liveLink: string | null;
}

export interface BookingType {
  ID: number;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: null | string;
  bookingCode: string;
  phone: string;
  userId: number;
  user: UserType;
  eventId: number;
  event: EventType;
}

export interface UserType {
  ID: number;
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null | string;
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  Events: EventType[];
  image: string;
  platform: string;
  salary: number;
  department: string;
  status: string;
  bio: string;
  plan: string;

  divisiId: number | null;
  divisi: DivisiType | null;
}

export interface DivisiType {
  ID: number;
  id: number;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: null | string;

  divisi: string;
}

export interface EventFormData {
  name?: string;
  description?: string;
  image?: string;
  location?: string;
  datetime?: string;
  private?: boolean;
  file?: string;
  tagId: number | null;
  type: string | null;
  count: number | null;
  price: number | null;
}

export interface TagType {
  ID: number;

  CreatedAt: string;

  UpdatedAt: string;

  DeletedAt: null | string;

  name: string;

  divisi: string;
}

export interface DummyUser {
  id: string;
  fullName: string;
  firstName: string;
  lastName: string;
  name: string;
  primaryEmailAddress: {
    emailAddress: string;
  };
  imageUrl: string;
}

export interface DummyStats {
  plan: "free" | "premium";
  monthlyCount: number;
  monthlyLimit: number | null;
  maxParticipants: number;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export interface SessionHost {
  id: string;
  name: string;
  email: string;
}

export interface SessionParticipant {
  user: {
    id: string;
    email: string;
  };
  name: string;
  joinedAt: string;
  leftAt: string | null;
}

export interface SessionMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
}

export type SessionStatus = "active" | "ended";

export interface DummySession {
  id: number;
  meetingId: string;
  title: string;
  status: SessionStatus;
  createdAt: string;
  endedAt: string | null;
  host: SessionHost;
  participants: SessionParticipant[];
  messages: SessionMessage[];
}

export interface DummyMeetingDetails {
  id: number;
  meetingId: string;
  title: string;
  status: SessionStatus;
  createdAt: string;
  host: SessionHost;
}

export interface DummyRemoteParticipant {
  socketId: string;
  userId: string;
  userName: string;
  stream: MediaStream | null;
  audioEnabled: boolean;
  videoEnabled: boolean;
}

export interface DummyInitialChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  time: string;
}

export interface Meet {
  success: boolean;
  message: string;
  meeting: {
    id: number;
    meetingId: string;
    title: string;
    hostId: number;
    status: SessionStatus;
    endedAt: string | null;
    createdAt: string;
    updatedAt: string;
    host: MeetHost;
  };
}

export interface MeetHost {
  id: number;
  name: string;
  email: string;
  image: string | null;
  plan: "free" | "premium";
  createdAt: string;
  updatedAt: string;
}