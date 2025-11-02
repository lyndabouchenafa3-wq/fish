import { LanguageProvider } from "@/contexts/LanguageContext";
import { Toaster } from "@/components/ui/toaster";
import ApplicationPage from "../../pages/ApplicationPage";

export default function ApplicationPageExample() {
  return (
    <LanguageProvider>
      <ApplicationPage 
        onSubmit={(data) => console.log("Application submitted:", data)} 
      />
      <Toaster />
    </LanguageProvider>
  );
}
