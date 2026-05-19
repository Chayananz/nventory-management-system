"use client";

import { useEffect, useState } from "react";
import { subscribeRoom } from "@/services/roomService";
import type { Room } from "@/types/room";

export function useRoom(roomCode: string) {
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeRoom(roomCode, (value) => {
      setRoom(value);
      setLoading(false);
    });
    return unsub;
  }, [roomCode]);

  return { room, loading };
}
