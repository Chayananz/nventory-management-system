export type MetricEventType =
  | "room_created"
  | "receipt_scanned"
  | "ai_completed"
  | "session_completed";

export type MetricEvent = {
  id?: string;
  eventType: MetricEventType;
  roomCode: string;
  timestamp: Date;
  durationMs?: number;
  itemCount?: number;
  memberCount?: number;
  aiConfidence?: number;
};

export type MetricsSummary = {
  totalSessions: number;
  averageDurationSec: number;
  averageItems: number;
  averageMembers: number;
};
