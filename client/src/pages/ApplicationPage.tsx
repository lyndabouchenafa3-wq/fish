import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DemoLabel from "@/components/DemoLabel";
import WarningBanner from "@/components/WarningBanner";
import LanguageToggle from "@/components/LanguageToggle";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ApplicationPageProps {
  onSubmit: (data: {
    selectedRole: string;
    startDate: string;
    backgroundInfo: string;
  }) => void;
}

export default function ApplicationPage({ onSubmit }: ApplicationPageProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [selectedRole, setSelectedRole] = useState("");
  const [startDate, setStartDate] = useState("");
  const [backgroundInfo, setBackgroundInfo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const roleKeys = ["pr", "media", "culture", "content", "brand", "corporate", "events"] as const;
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSubmit({
      selectedRole,
      startDate,
      backgroundInfo,
    });
    
    toast({
      title: t.successMessage,
      description: language === "en" 
        ? "Your information has been recorded for this training exercise."
        : "Vos informations ont été enregistrées pour cet exercice de formation.",
    });
    
    setIsSubmitting(false);
  };
  
  return (
    <div className="min-h-screen bg-background">
      <DemoLabel />
      
      <header className="border-b border-border bg-background">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CP</span>
            </div>
            <span className="font-semibold text-lg text-foreground">Career Portal</span>
          </div>
          <LanguageToggle />
        </div>
      </header>
      
      <WarningBanner />
      
      <main className="max-w-2xl mx-auto px-4 py-12">
        <Card className="p-8 shadow-lg">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-foreground mb-2" data-testid="text-application-title">
              {t.applicationTitle}
            </h1>
            <p className="text-sm text-muted-foreground" data-testid="text-application-subtitle">
              {t.applicationSubtitle}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="role" className="text-sm font-medium">
                {t.roleLabel}
              </Label>
              <Select value={selectedRole} onValueChange={setSelectedRole} required>
                <SelectTrigger className="h-12" data-testid="select-role">
                  <SelectValue placeholder={t.rolePlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {roleKeys.map((key) => (
                    <SelectItem key={key} value={key} data-testid={`option-role-${key}`}>
                      {t.roles[key]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium">
                {t.startDateLabel}
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-12"
                data-testid="input-start-date"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="background" className="text-sm font-medium">
                {t.backgroundLabel}
              </Label>
              <Textarea
                id="background"
                placeholder={t.backgroundPlaceholder}
                value={backgroundInfo}
                onChange={(e) => setBackgroundInfo(e.target.value)}
                className="min-h-32 resize-none"
                data-testid="textarea-background"
                required
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold"
              disabled={isSubmitting}
              data-testid="button-submit"
            >
              {isSubmitting ? t.submitting : t.submitButton}
              {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  );
}
