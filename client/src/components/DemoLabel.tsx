import { useLanguage } from "@/contexts/LanguageContext";
import { ShieldAlert } from "lucide-react";

export default function DemoLabel() {
  const { t } = useLanguage();
  
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-destructive/90 backdrop-blur-sm text-destructive-foreground px-4 py-2 rounded-lg shadow-lg" data-testid="label-demo">
      <ShieldAlert className="h-4 w-4" />
      <span className="text-sm font-semibold">{t.demoLabel}</span>
    </div>
  );
}
