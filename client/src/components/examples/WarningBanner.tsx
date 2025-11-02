import { LanguageProvider } from "@/contexts/LanguageContext";
import WarningBanner from "../WarningBanner";

export default function WarningBannerExample() {
  return (
    <LanguageProvider>
      <WarningBanner />
    </LanguageProvider>
  );
}
