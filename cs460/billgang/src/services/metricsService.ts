"use client";

import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { MetricEvent } from "@/types/metrics";
import { addLocalMetric, getLocalMetrics } from "./localStore";

export async function recordMetric(metric: Omit<MetricEvent, "timestamp"> & { timestamp?: Date }) {
  const payload = { ...metric, timestamp: metric.timestamp ?? new Date() };
  if (isFirebaseConfigured && db) {
    await addDoc(collection(db, "metrics"), { ...payload, timestamp: serverTimestamp() });
  } else {
    addLocalMetric(payload);
  }
}

export async function fetchMetrics() {
  if (isFirebaseConfigured && db) {
    const snap = await getDocs(query(collection(db, "metrics"), orderBy("timestamp", "desc"), limit(200)));
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return { ...data, id: docSnap.id, timestamp: data.timestamp?.toDate?.() ?? new Date() } as MetricEvent;
    });
  }
  return getLocalMetrics();
}
