"use client";

import { doc, getDoc, onSnapshot, runTransaction, serverTimestamp, updateDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { generateRoomCode, toDate } from "@/lib/utils";
import { requireCurrentUser } from "@/services/authService";
import type { ReceiptData } from "@/types/receipt";
import type { Room, RoomStatus } from "@/types/room";
import { getLocalRooms, setLocalRoom } from "./localStore";

const PARTIES_COLLECTION = "parties";
const MAX_CODE_GENERATION_ATTEMPTS = 8;

export async function createRoom(hostName: string, hostPromptPayId: string) {
  const user = requireCurrentUser();
  const baseRoom: Omit<Room, "roomCode"> = {
    hostId: user.uid,
    hostName,
    hostPromptPayId,
    createdAt: new Date(),
    status: "waiting",
    receipt: null,
    completedAt: null,
  };

  if (isFirebaseConfigured && db) {
    for (let attempt = 0; attempt < MAX_CODE_GENERATION_ATTEMPTS; attempt += 1) {
      const roomCode = generateRoomCode();
      const partyRef = doc(db, PARTIES_COLLECTION, roomCode);
      const created = await runTransaction(db, async (transaction) => {
        const existing = await transaction.get(partyRef);
        if (existing.exists()) return null;

        transaction.set(partyRef, {
          ...baseRoom,
          roomCode,
          memberIds: [user.uid],
          createdAt: serverTimestamp(),
          completedAt: null,
        });

        return { ...baseRoom, roomCode };
      });

      if (created) return created;
    }
    throw new Error("Could not generate a unique party code. Please try again.");
  }

  const roomCode = generateRoomCode();
  const room = { ...baseRoom, roomCode };
  if (getLocalRooms()[roomCode]) throw new Error("Duplicate party code. Please try again.");
  setLocalRoom(room);
  return room;
}

export async function getRoom(roomCode: string) {
  if (isFirebaseConfigured && db) {
    const snap = await getDoc(doc(db, PARTIES_COLLECTION, roomCode));
    if (!snap.exists()) return null;
    return convertRoom(roomCode, snap.data());
  }
  return getLocalRooms()[roomCode] ?? null;
}

export function subscribeRoom(roomCode: string, callback: (room: Room | null) => void) {
  if (isFirebaseConfigured && db) {
    return onSnapshot(doc(db, PARTIES_COLLECTION, roomCode), (snap) => {
      callback(snap.exists() ? convertRoom(roomCode, snap.data()) : null);
    });
  }
  callback(getLocalRooms()[roomCode] ?? null);
  const listener = () => callback(getLocalRooms()[roomCode] ?? null);
  window.addEventListener("billgang-storage", listener);
  return () => window.removeEventListener("billgang-storage", listener);
}

export async function updateRoomStatus(roomCode: string, status: RoomStatus) {
  if (isFirebaseConfigured && db) await updateDoc(doc(db, PARTIES_COLLECTION, roomCode), { status });
  else {
    const room = getLocalRooms()[roomCode];
    if (room) setLocalRoom({ ...room, status });
  }
}

export async function attachReceipt(roomCode: string, receipt: ReceiptData) {
  if (isFirebaseConfigured && db) await updateDoc(doc(db, PARTIES_COLLECTION, roomCode), { receipt, status: "selecting" });
  else {
    const room = getLocalRooms()[roomCode];
    if (room) setLocalRoom({ ...room, receipt, status: "selecting" });
  }
}

export async function completeRoom(roomCode: string) {
  if (isFirebaseConfigured && db) await updateDoc(doc(db, PARTIES_COLLECTION, roomCode), { status: "completed", completedAt: serverTimestamp() });
  else {
    const room = getLocalRooms()[roomCode];
    if (room) setLocalRoom({ ...room, status: "completed", completedAt: new Date() });
  }
}

function convertRoom(roomCode: string, data: Record<string, unknown>): Room {
  return {
    roomCode,
    hostId: String(data.hostId ?? ""),
    hostName: String(data.hostName ?? ""),
    hostPromptPayId: String(data.hostPromptPayId ?? ""),
    createdAt: toDate(data.createdAt),
    status: (data.status as RoomStatus) ?? "waiting",
    receipt: (data.receipt as ReceiptData | null) ?? null,
    completedAt: toDate(data.completedAt),
  };
}
