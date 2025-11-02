import { LanguageProvider } from "@/contexts/LanguageContext";
import RolesList from "../RolesList";

export default function RolesListExample() {
  return (
    <LanguageProvider>
      <RolesList />
    </LanguageProvider>
  );
}
