"use client";

import { arrayUnion, collection, doc, onSnapshot, runTransaction, serverTimestamp, updateDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { requireCurrentUser } from "@/services/authService";
import { toDate } from "@/lib/utils";
import type { ItemSelection, Member } from "@/types/member";
import { getLocalMembers, setLocalMembers } from "./localStore";

const PARTIES_COLLECTION = "parties";

export async function joinRoom(roomCode: string, name: string) {
  const user = requireCurrentUser();
  const id = user.uid;
  const member: Member = { id, userId: id, name, joinedAt: new Date(), selections: [], finalAmount: null, confirmedAt: null };
  if (isFirebaseConfigured && db) {
    const partyRef = doc(db, PARTIES_COLLECTION, roomCode);
    const memberRef = doc(db, PARTIES_COLLECTION, roomCode, "members", id);

    await runTransaction(db, async (transaction) => {
      const partySnap = await transaction.get(partyRef);
      if (!partySnap.exists()) throw new Error("Party code not found.");

      const memberSnap = await transaction.get(memberRef);
      if (memberSnap.exists()) {
        transaction.update(memberRef, {
          name,
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.set(memberRef, {
          ...member,
          joinedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          confirmedAt: null,
        });
      }

      transaction.update(partyRef, {
        memberIds: arrayUnion(id),
        updatedAt: serverTimestamp(),
      });
    });
  } else {
    const members = getLocalMembers(roomCode);
    setLocalMembers(roomCode, [...members.filter((m) => m.id !== id), member]);
  }
  return member;
}

export function subscribeMembers(roomCode: string, callback: (members: Member[]) => void) {
  if (isFirebaseConfigured && db) {
    return onSnapshot(collection(db, PARTIES_COLLECTION, roomCode, "members"), (snap) => {
      callback(snap.docs.map((item) => convertMember(item.id, item.data())));
    });
  }
  callback(getLocalMembers(roomCode));
  const listener = () => callback(getLocalMembers(roomCode));
  window.addEventListener("billgang-storage", listener);
  return () => window.removeEventListener("billgang-storage", listener);
}

export async function saveSelections(roomCode: string, memberId: string, selections: ItemSelection[], finalAmount: number | null) {
  if (isFirebaseConfigured && db) {
    const user = requireCurrentUser();
    if (user.uid !== memberId) throw new Error("You can only save your own selections.");
    await updateDoc(doc(db, PARTIES_COLLECTION, roomCode, "members", memberId), { selections, finalAmount, confirmedAt: serverTimestamp() });
  } else {
    setLocalMembers(roomCode, getLocalMembers(roomCode).map((member) => (
      member.id === memberId ? { ...member, selections, finalAmount, confirmedAt: new Date() } : member
    )));
  }
}

function convertMember(id: string, data: Record<string, unknown>): Member {
  return {
    id,
    userId: String(data.userId ?? id),
    name: String(data.name ?? "สมาชิก"),
    joinedAt: toDate(data.joinedAt),
    selections: (data.selections as ItemSelection[]) ?? [],
    finalAmount: typeof data.finalAmount === "number" ? data.finalAmount : null,
    confirmedAt: toDate(data.confirmedAt),
  };
}
