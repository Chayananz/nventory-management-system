"use client";

import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { toDate } from "@/lib/utils";
import { requireCurrentUser } from "@/services/authService";
import type { Room, RoomStatus } from "@/types/room";
import { getLocalRooms } from "./localStore";

const PARTIES_COLLECTION = "parties";

export type UserProfile = {
  uid: string;
  email: string | null;
  displayName: string;
  createdAt: Date | null;
};

export type ProfileStats = {
  createdCount: number;
  joinedCount: number;
  totalCount: number;
  recentRooms: Room[];
};

export type ProfileSummary = {
  profile: UserProfile;
  stats: ProfileStats;
};

export async function getProfileSummary(): Promise<ProfileSummary> {
  const user = requireCurrentUser();
  const fallbackProfile: UserProfile = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || user.email?.split("@")[0] || "User",
    createdAt: null,
  };

  if (!isFirebaseConfigured || !db) {
    const rooms = Object.values(getLocalRooms());
    const createdRooms = rooms.filter((room) => room.hostId === user.uid);
    const joinedRooms = createdRooms;
    return {
      profile: fallbackProfile,
      stats: buildStats(createdRooms, joinedRooms),
    };
  }

  const [profileSnap, createdSnap, joinedSnap] = await Promise.all([
    getDoc(doc(db, "users", user.uid)),
    getDocs(query(collection(db, PARTIES_COLLECTION), where("hostId", "==", user.uid))),
    getDocs(query(collection(db, PARTIES_COLLECTION), where("memberIds", "array-contains", user.uid))),
  ]);

  const profileData = profileSnap.exists() ? profileSnap.data() : {};
  const profile: UserProfile = {
    uid: user.uid,
    email: String(profileData.email ?? user.email ?? ""),
    displayName: String(profileData.displayName ?? fallbackProfile.displayName),
    createdAt: toDate(profileData.createdAt),
  };

  const createdRooms = createdSnap.docs.map((item) => convertRoom(item.id, item.data()));
  const joinedRooms = joinedSnap.docs.map((item) => convertRoom(item.id, item.data()));

  return {
    profile,
    stats: buildStats(createdRooms, joinedRooms),
  };
}

function buildStats(createdRooms: Room[], joinedRooms: Room[]): ProfileStats {
  const roomMap = new Map<string, Room>();
  for (const room of [...createdRooms, ...joinedRooms]) roomMap.set(room.roomCode, room);
  const recentRooms = Array.from(roomMap.values())
    .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
    .slice(0, 5);

  return {
    createdCount: createdRooms.length,
    joinedCount: joinedRooms.length,
    totalCount: roomMap.size,
    recentRooms,
  };
}

function convertRoom(roomCode: string, data: Record<string, unknown>): Room {
  return {
    roomCode,
    hostId: String(data.hostId ?? ""),
    hostName: String(data.hostName ?? ""),
    hostPromptPayId: String(data.hostPromptPayId ?? ""),
    createdAt: toDate(data.createdAt),
    status: (data.status as RoomStatus) ?? "waiting",
    receipt: null,
    completedAt: toDate(data.completedAt),
  };
}
