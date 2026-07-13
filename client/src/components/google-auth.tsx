import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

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

  if (isGoogleUser) {
    return (
      <div className="flex items-center space-x-1 sm:space-x-2 border-l pl-1 sm:pl-2 ml-1 sm:ml-2">
        <div className="text-xs sm:text-sm hidden md:block" data-testid="text-google-user">
          <span className="font-medium">{data!.user!.displayName || data!.user!.username}</span>
          {data!.user!.email && (
            <div className="text-xs text-muted-foreground">{data!.user!.email}</div>
          )}
        </div>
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
