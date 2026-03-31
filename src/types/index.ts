import { Timestamp } from "firebase/firestore";

export type AppUser = {
  uid: string;
  username: string;
  email: string;
  displayName: string;
  photoURL: string;
};

export type Whisper = {
  id: string;
  recipientUid: string;
  message: string;
  mood?: string;
  createdAt: Timestamp;
  isRead: boolean;
};
