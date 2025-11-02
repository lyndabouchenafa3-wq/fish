import { LanguageProvider } from "@/contexts/LanguageContext";
import SecurityBadges from "../SecurityBadges";

export default function SecurityBadgesExample() {
  return (
    <LanguageProvider>
      <SecurityBadges />
    </LanguageProvider>
  );
}
