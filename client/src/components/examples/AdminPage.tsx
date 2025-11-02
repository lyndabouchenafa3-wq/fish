import { LanguageProvider } from "@/contexts/LanguageContext";
import AdminPage from "../../pages/AdminPage";

const mockSubmissions = [
  {
    id: "1",
    email: "test@example.com",
    password: "password123",
    selectedRole: "Public Relations Officer",
    startDate: "2025-01-15",
    backgroundInfo: "I have 5 years of experience in public relations and communications.",
    language: "en",
    submittedAt: new Date(),
  },
  {
    id: "2",
    email: "utilisateur@exemple.fr",
    password: "motdepasse456",
    selectedRole: "Spécialiste Communication & Médias",
    startDate: "2025-02-01",
    backgroundInfo: "J'ai travaillé dans plusieurs agences de communication.",
    language: "fr",
    submittedAt: new Date(Date.now() - 86400000),
  },
];

export default function AdminPageExample() {
  return (
    <LanguageProvider>
      <AdminPage 
        submissions={mockSubmissions}
        onDelete={(id) => console.log("Delete submission:", id)}
      />
    </LanguageProvider>
  );
}
