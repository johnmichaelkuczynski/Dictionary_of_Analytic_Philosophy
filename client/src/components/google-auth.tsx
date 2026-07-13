import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { LogOut, BarChart3 } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const ADMIN_EMAIL = "johnmichaelkuczynski@gmail.com";

interface GoogleUser {
  id: number;
  username: string;
  email: string | null;
  displayName: string | null;
}

interface AuthStatus {
  authenticated: boolean;
  user: GoogleUser | null;
}

export function GoogleAuth() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data } = useQuery<AuthStatus>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({ title: "Signed out", description: "You have been signed out of Google." });
      window.location.href = "/";
    },
  });

  const isGoogleUser = data?.authenticated && data.user;

  const isAdminUser =
    isGoogleUser && data!.user!.email?.toLowerCase() === ADMIN_EMAIL;

  if (isGoogleUser) {
    return (
      <div className="flex items-center space-x-1 sm:space-x-2 border-l pl-1 sm:pl-2 ml-1 sm:ml-2">
        <div className="text-xs sm:text-sm hidden md:block" data-testid="text-google-user">
          <span className="font-medium">{data!.user!.displayName || data!.user!.username}</span>
          {data!.user!.email && (
            <div className="text-xs text-muted-foreground">{data!.user!.email}</div>
          )}
        </div>
        {isAdminUser && (
          <Link href="/administrative">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center space-x-1 whitespace-nowrap"
              data-testid="link-administrative"
            >
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Administrative</span>
            </Button>
          </Link>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
          className="flex items-center space-x-1"
          data-testid="button-google-logout"
          title="Sign out"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        window.location.href = "/auth/google";
      }}
      className="flex items-center space-x-1 sm:space-x-2 whitespace-nowrap"
      data-testid="button-google-login"
    >
      <SiGoogle className="h-4 w-4 text-[#4285F4]" />
      <span className="hidden sm:inline">Sign in with Google</span>
      <span className="sm:hidden">Sign in</span>
    </Button>
  );
}
