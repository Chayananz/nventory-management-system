import type { ReceiptData } from "./receipt";

export type RoomStatus = "waiting" | "scanning" | "selecting" | "completed";

export type Room = {
  roomCode: string;
  hostId: string;
  hostName: string;
  hostPromptPayId: string;
  createdAt: Date | null;
  status: RoomStatus;
  receipt: ReceiptData | null;
  completedAt: Date | null;
};
