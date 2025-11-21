"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useRouter } from "next/navigation";
import { useLogout } from "@/hooks/useLogout";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  const { data: user, isLoading, isError } = useCurrentUser();
  const { mutateAsync, isPending } = useLogout();

  const handleLogout = async () => {
    await mutateAsync();
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-sm font-bold text-primary-foreground">✓</span>
          </div>
          <span className="text-xl font-bold text-foreground">TodoApp</span>
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Desktop links */}
          <div className="hidden sm:flex gap-2">
            {isLoading ? (
              <>
                <Skeleton className="h-8 w-16 rounded-md" />
                <Skeleton className="h-8 w-16 rounded-md" />
                <Skeleton className="h-8 w-20 rounded-md" />
              </>
            ) : (
              <>
                <Link href="/" className="cursor-pointer">
                  <Button className="cursor-pointer" variant="ghost" size="sm">
                    Home
                  </Button>
                </Link>

                {user ? (
                  <Button
                    variant="destructive"
                    size="sm"
                    className="cursor-pointer"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                ) : (
                  <>
                    <Link href="/login" className="cursor-pointer">
                      <Button
                        className="cursor-pointer"
                        variant="ghost"
                        size="sm"
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/register" className="cursor-pointer">
                      <Button
                        className="cursor-pointer"
                        variant="ghost"
                        size="sm"
                      >
                        Register
                      </Button>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          {/* Theme Toggle */}
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className="cursor-pointer"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
