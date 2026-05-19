"use client";

import { useEffect, useState } from "react";
import { subscribeMembers } from "@/services/memberService";
import type { Member } from "@/types/member";

export function useMembers(roomCode: string) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeMembers(roomCode, (value) => {
      setMembers(value);
      setLoading(false);
    });
    return unsub;
  }, [roomCode]);

  return { members, loading };
}
