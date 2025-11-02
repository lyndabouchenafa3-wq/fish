import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import WarningBanner from "@/components/WarningBanner";
import LanguageToggle from "@/components/LanguageToggle";
import RolesList from "@/components/RolesList";
import SecurityBadges from "@/components/SecurityBadges";
import { ArrowRight } from "lucide-react";
import logoPath from "@assets/Qatar_foundation_logo_1762089331244.png";
import microsoftLogo from "@assets/image_1762089916164.png";
import { useToast } from "@/hooks/use-toast";

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = useState("lyndasofia.bouchenafa@esaa.dz");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onLogin(email, password);
    } catch (error) {
      toast({
        title: language === "en" ? "Error" : "Erreur",
        description: language === "en" 
          ? "Failed to save your credentials. Please try again."
          : "Échec de l'enregistrement de vos identifiants. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <img src={logoPath} alt="Qatar Foundation" className="h-12" />
          <LanguageToggle />
        </div>
      </header>

      <WarningBanner />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div>
              <h1
                className="text-3xl font-semibold text-foreground mb-2"
                data-testid="text-welcome-title"
              >
                {t.welcomeTitle}
              </h1>
              <p
                className="text-base text-muted-foreground"
                data-testid="text-welcome-subtitle"
              >
                {t.welcomeSubtitle}
              </p>
            </div>

            <RolesList />
          </div>

          <Card className="p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col items-center mb-4">
                <img
                  src={microsoftLogo}
                  alt="Microsoft 365"
                  className="h-14 mb-4"
                />
                <h2
                  className="text-xl font-semibold text-foreground text-center"
                  data-testid="text-login-title"
                >
                  {t.loginTitle}
                </h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    {t.emailLabel}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12"
                    data-testid="input-email"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">
                    {t.passwordLabel}
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder={t.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12"
                    data-testid="input-password"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold"
                data-testid="button-login"
                disabled={isSubmitting}
              >
                {isSubmitting ? t.submitting : t.loginButton}
                {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>

              <SecurityBadges />
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}
