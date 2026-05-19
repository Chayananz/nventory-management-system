import type { Member } from "@/types/member";
import type { MetricEvent } from "@/types/metrics";
import type { Room } from "@/types/room";

const ROOMS_KEY = "billgang.rooms";
const MEMBERS_KEY = "billgang.members";
const METRICS_KEY = "billgang.metrics";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("billgang-storage"));
}

export function getLocalRooms() {
  const rooms = read<Record<string, Room>>(ROOMS_KEY, {});
  return Object.fromEntries(Object.entries(rooms).map(([code, room]) => [code, {
    ...room,
    createdAt: room.createdAt ? new Date(room.createdAt) : null,
    completedAt: room.completedAt ? new Date(room.completedAt) : null,
  }]));
}

export function setLocalRoom(room: Room) {
  write(ROOMS_KEY, { ...getLocalRooms(), [room.roomCode]: room });
}

export function getLocalMembers(roomCode: string) {
  return (read<Record<string, Member[]>>(MEMBERS_KEY, {})[roomCode] ?? []).map((member) => ({
    ...member,
    joinedAt: member.joinedAt ? new Date(member.joinedAt) : null,
    confirmedAt: member.confirmedAt ? new Date(member.confirmedAt) : null,
  }));
}

export function setLocalMembers(roomCode: string, members: Member[]) {
  write(MEMBERS_KEY, { ...read<Record<string, Member[]>>(MEMBERS_KEY, {}), [roomCode]: members });
}

export function getLocalMetrics() {
  return read<MetricEvent[]>(METRICS_KEY, []).map((metric) => ({
    ...metric,
    timestamp: metric.timestamp ? new Date(metric.timestamp) : new Date(),
  }));
}

export function addLocalMetric(metric: MetricEvent) {
  write(METRICS_KEY, [{ ...metric, id: crypto.randomUUID() }, ...getLocalMetrics()].slice(0, 200));
}
