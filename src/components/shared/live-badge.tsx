import { Radio } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function LiveBadge({ minute }: { minute?: number }) {
  return (
    <Badge variant="live" className="gap-1.5">
      <Radio className="size-3.5" />
      {minute ? `${minute}'` : "Ao vivo"}
    </Badge>
  );
}
