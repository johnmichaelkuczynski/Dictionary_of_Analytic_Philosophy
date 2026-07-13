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

export function GoogleAuthBar() {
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

  if (!isGoogleUser) {
    return (
      <div className="w-full bg-slate-900 text-white px-3 sm:px-6 py-2 flex items-center justify-end">
        <Button
          size="sm"
          onClick={() => {
            window.location.href = "/auth/google";
          }}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white"
          data-testid="button-google-login"
        >
          <SiGoogle className="h-4 w-4" />
          <span>Sign in with Google</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-900 text-white px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0" data-testid="text-google-user">
        <SiGoogle className="h-4 w-4 flex-shrink-0 text-[#4285F4]" />
        <span className="text-sm truncate">
          Signed in as{" "}
          <span className="font-semibold">
            {data!.user!.email || data!.user!.displayName || data!.user!.username}
          </span>
        </span>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {isAdminUser && (
          <Link href="/administrative">
            <Button
              variant="secondary"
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
          size="sm"
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
          className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white whitespace-nowrap"
          data-testid="button-google-logout"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </Button>
      </div>
    </div>
  );
}
