import { Loader2 } from "lucide-react";

export function LoadingSpinner({ label = "กำลังโหลด..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
      <Loader2 className="h-5 w-5 animate-spin text-[#888]" />
      <span>{label}</span>
    </div>
  );
}
