import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  
  return (
    <div className="flex items-center gap-2 bg-card border border-card-border rounded-lg p-1" data-testid="toggle-language">
      <Button
        size="sm"
        variant={language === "en" ? "default" : "ghost"}
        onClick={() => setLanguage("en")}
        className="h-8 px-3 text-sm font-medium"
        data-testid="button-language-en"
      >
        EN
      </Button>
      <Button
        size="sm"
        variant={language === "fr" ? "default" : "ghost"}
        onClick={() => setLanguage("fr")}
        className="h-8 px-3 text-sm font-medium"
        data-testid="button-language-fr"
      >
        FR
      </Button>
    </div>
  );
}
