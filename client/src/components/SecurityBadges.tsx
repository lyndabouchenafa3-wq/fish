import { useLanguage } from "@/contexts/LanguageContext";
import { ShieldCheck, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SecurityBadges() {
  const { t } = useLanguage();
  
  return (
    <div className="flex items-center justify-center gap-4 flex-wrap" data-testid="container-security-badges">
      <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1.5" data-testid="badge-verified">
        <CheckCircle className="h-3.5 w-3.5 text-chart-2" />
        <span className="text-xs font-medium">{t.verifiedBadge}</span>
      </Badge>
      <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1.5" data-testid="badge-secure">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
        <span className="text-xs font-medium">{t.secureBadge}</span>
      </Badge>
    </div>
  );
}
