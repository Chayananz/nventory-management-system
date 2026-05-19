import { Users } from "lucide-react";
import type { Member } from "@/types/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MemberList({ members }: { members: Member[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-[#888]" /> สมาชิกในห้อง</CardTitle>
      </CardHeader>
      <CardContent>
        {members.length === 0 ? (
          <p className="text-sm text-muted-foreground">ยังไม่มีสมาชิก แชร์ QR หรือรหัสห้องให้เพื่อนเข้าร่วมได้เลย</p>
        ) : (
          <ul className="space-y-2">
            {members.map((member) => (
              <li key={member.id} className="flex items-center justify-between rounded-xl bg-[#F5F5F0] px-4 py-2.5">
                <span className="font-semibold">{member.name}</span>
                <span className="text-xs text-muted-foreground">{member.confirmedAt ? "เลือกแล้ว" : "รอเลือก"}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
