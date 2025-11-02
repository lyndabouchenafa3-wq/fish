import { useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle2 } from "lucide-react";

export default function RolesList() {
  const { t } = useLanguage();
  
  const roleKeys = ["pr", "media", "culture", "content", "brand", "corporate", "events"] as const;
  
  return (
    <div className="space-y-2">
      <h3 className="text-base font-semibold text-foreground mb-4" data-testid="text-roles-title">
        {t.availableRoles}
      </h3>
      <div className="space-y-3">
        {roleKeys.map((key, index) => (
          <div key={key} className="flex items-start gap-3" data-testid={`item-role-${index}`}>
            <CheckCircle2 className="h-5 w-5 text-chart-2 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-foreground leading-relaxed">
              {t.roles[key]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
