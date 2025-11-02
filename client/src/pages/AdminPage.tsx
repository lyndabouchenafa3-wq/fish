import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DemoLabel from "@/components/DemoLabel";
import LanguageToggle from "@/components/LanguageToggle";
import { Trash2, Calendar, User, Briefcase, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Submission } from "@shared/schema";

interface AdminPageProps {
  submissions: Submission[];
  onDelete: (id: string) => void;
}

export default function AdminPage({ submissions, onDelete }: AdminPageProps) {
  const { t } = useLanguage();
  
  const today = new Date().toDateString();
  const todayCount = submissions.filter(
    (sub) => new Date(sub.submittedAt).toDateString() === today
  ).length;
  
  return (
    <div className="min-h-screen bg-background">
      <DemoLabel />
      
      <header className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CP</span>
            </div>
            <span className="font-semibold text-lg text-foreground">Admin Dashboard</span>
          </div>
          <LanguageToggle />
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-foreground mb-2" data-testid="text-admin-title">
            {t.adminTitle}
          </h1>
          <p className="text-base text-muted-foreground" data-testid="text-admin-subtitle">
            {t.adminSubtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">{t.totalSubmissions}</p>
              <p className="text-4xl font-bold text-foreground" data-testid="text-total-count">
                {submissions.length}
              </p>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">{t.todaySubmissions}</p>
              <p className="text-4xl font-bold text-foreground" data-testid="text-today-count">
                {todayCount}
              </p>
            </div>
          </Card>
        </div>
        
        {submissions.length === 0 ? (
          <Card className="p-12">
            <p className="text-center text-muted-foreground" data-testid="text-no-submissions">
              {t.noSubmissions}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {submissions.map((submission, index) => (
              <Card key={submission.id} className="p-6" data-testid={`card-submission-${index}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {submission.language.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {t.submittedOn} {new Date(submission.submittedAt).toLocaleString()}
                    </span>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete(submission.id)}
                    data-testid={`button-delete-${index}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">
                      {t.loginCredentials}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <User className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="text-foreground break-all">{submission.email}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <p className="text-xs text-muted-foreground ml-6">Password</p>
                        <p className="text-foreground font-mono text-xs break-all">
                          {submission.password}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {submission.selectedRole && (
                    <div className="border-t border-border pt-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">
                        {t.applicationDetails}
                      </h3>
                      <div className="space-y-3 text-sm">
                        {submission.selectedRole && (
                          <div className="flex items-start gap-2">
                            <Briefcase className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground">{t.selectedRole}</p>
                              <p className="text-foreground">{submission.selectedRole}</p>
                            </div>
                          </div>
                        )}
                        
                        {submission.startDate && (
                          <div className="flex items-start gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground">{t.startDate}</p>
                              <p className="text-foreground">{submission.startDate}</p>
                            </div>
                          </div>
                        )}
                        
                        {submission.backgroundInfo && (
                          <div className="flex items-start gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground">{t.background}</p>
                              <p className="text-foreground text-xs leading-relaxed">
                                {submission.backgroundInfo}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
