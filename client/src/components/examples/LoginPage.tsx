import { LanguageProvider } from "@/contexts/LanguageContext";
import LoginPage from "../../pages/LoginPage";

export default function LoginPageExample() {
  return (
    <LanguageProvider>
      <LoginPage onLogin={(email, password) => console.log("Login:", email, password)} />
    </LanguageProvider>
  );
}
