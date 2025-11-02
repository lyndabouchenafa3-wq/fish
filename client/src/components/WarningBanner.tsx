import { useLanguage } from "@/contexts/LanguageContext";
import { AlertTriangle } from "lucide-react";

export default function WarningBanner() {
  const { t } = useLanguage();
  
  return (
    <div className="w-full bg-amber-500/20 border-l-4 border-amber-500 p-4" data-testid="banner-warning">
      <div className="flex items-center gap-3 max-w-6xl mx-auto">
        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
          {t.warningBanner}
        </p>
      </div>
    </div>
  );
}
