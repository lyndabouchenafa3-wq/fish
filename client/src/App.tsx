import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/LoginPage";
import ApplicationPage from "@/pages/ApplicationPage";
import AdminPage from "@/pages/AdminPage";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/contexts/LanguageContext";
import type { InsertSubmission, Submission } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

function AppRoutes() {
  const { language } = useLanguage();
  
  const { data: submissions = [], refetch } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });
  
  const createSubmission = useMutation({
    mutationFn: async (data: InsertSubmission) => {
      return apiRequest("POST", "/api/submissions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
    },
  });
  
  const deleteSubmission = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/submissions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
    },
  });
  
  const handleLogin = (email: string, password: string) => {
    sessionStorage.setItem("loginData", JSON.stringify({ email, password }));
    window.location.href = "/application";
  };
  
  const handleApplicationSubmit = (data: {
    selectedRole: string;
    startDate: string;
    backgroundInfo: string;
  }) => {
    const loginDataStr = sessionStorage.getItem("loginData");
    if (loginDataStr) {
      const loginData = JSON.parse(loginDataStr);
      createSubmission.mutate({
        email: loginData.email,
        password: loginData.password,
        selectedRole: data.selectedRole,
        startDate: data.startDate,
        backgroundInfo: data.backgroundInfo,
        language,
      });
    }
  };
  
  return (
    <Switch>
      <Route path="/" component={() => <LoginPage onLogin={handleLogin} />} />
      <Route path="/application" component={() => <ApplicationPage onSubmit={handleApplicationSubmit} />} />
      <Route 
        path="/admin" 
        component={() => (
          <AdminPage 
            submissions={submissions}
            onDelete={(id) => deleteSubmission.mutate(id)}
          />
        )} 
      />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <AppRoutes />
          <Toaster />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
