import { LanguageProvider } from "@/contexts/LanguageContext";
import DemoLabel from "../DemoLabel";

export default function DemoLabelExample() {
  return (
    <LanguageProvider>
      <DemoLabel />
    </LanguageProvider>
  );
}
