import { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { BookOpen, Loader2 } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { GoogleAuthBar } from "@/components/google-auth";

interface AuthStatus {
  authenticated: boolean;
  user: {
    id: number;
    username: string;
    email: string | null;
    displayName: string | null;
  } | null;
}

export function useGoogleAuthStatus() {
  return useQuery<AuthStatus>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });
}

export function AuthGate({ children }: { children: ReactNode }) {
  const { data, isLoading } = useGoogleAuthStatus();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-auth" />
      </div>
    );
  }

  if (!data?.authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-primary/10">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-semibold text-foreground">
              Dictionary of Analytic Philosophy
            </h1>
            <p className="text-muted-foreground">by J.-M. Kuczynski</p>
            <p className="text-sm text-muted-foreground">
              Sign in with your Google account to access this book and its AI-powered
              study tools.
            </p>
          </div>
          <Button
            size="lg"
            className="w-full flex items-center justify-center space-x-3"
            onClick={() => {
              window.location.href = "/auth/google";
            }}
            data-testid="button-gate-google-login"
          >
            <SiGoogle className="h-5 w-5" />
            <span>Sign in with Google</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="sticky top-0 z-[60]">
        <GoogleAuthBar />
      </div>
      {children}
    </>
  );
}
