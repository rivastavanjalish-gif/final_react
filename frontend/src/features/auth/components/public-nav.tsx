import { Link } from "react-router-dom";
import { Menu, PanelsTopLeft } from "lucide-react";
import { Suspense } from "react";
import { Logo } from "@/shared/components/common/logo";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Logout } from "@/features/auth/components/logout";
import { ThemeToggle } from "@/shared/components/common/theme-menu";
const dashboardPath = {
  CUSTOMER: "/dashboard",
  ADMIN: "/admin/dashboard",
  OWNER: "/owner/dashboard",
};
import { useRouteLoaderData } from "react-router-dom";
import type { getSessionUser } from "@/features/auth/api";

function AccountLinks({ mobileMenu = false }: { mobileMenu?: boolean }) {
  const user = useRouteLoaderData("public") as Awaited<
    ReturnType<typeof getSessionUser>
  >;
  if (mobileMenu) {
    return user ? null : (
      <DialogClose asChild>
        <Button asChild>
          <Link to="/register">Get started</Link>
        </Button>
      </DialogClose>
    );
  }
  if (user) {
    return (
      <>
        <Button asChild variant="ghost" className="shrink-0 px-3">
          <Link to={dashboardPath[user.role]} aria-label="Dashboard">
            <PanelsTopLeft size={18} aria-hidden />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </Button>
        <Logout />
      </>
    );
  }
  return (
    <>
      <Button asChild variant="ghost" className="shrink-0 px-3">
        <Link to="/login">Log in</Link>
      </Button>
      <Button asChild className="hidden md:inline-flex">
        <Link to="/register">Get started</Link>
      </Button>
    </>
  );
}

export function PublicNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-[83rem] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
        <Logo />
        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 text-sm font-semibold lg:flex lg:gap-7"
        >
          <Link to="/turfs" className="hover:text-brand-dot">
            Explore turfs
          </Link>
          <Link to="/#how-it-works" className="hover:text-brand-dot">
            How it works
          </Link>
          <Link to="/#owners" className="hover:text-brand-dot">
            For owners
          </Link>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Suspense fallback={null}>
            <AccountLinks />
          </Suspense>
          <div className="lg:hidden">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation"
                >
                  <Menu size={22} />
                </Button>
              </DialogTrigger>
              <DialogContent
                title="PitchMate"
                description="Explore the site or access your account."
              >
                <nav aria-label="Mobile primary" className="grid gap-2">
                  <DialogClose asChild>
                    <Link
                      to="/turfs"
                      className="rounded-lg p-2 hover:bg-background"
                    >
                      Explore turfs
                    </Link>
                  </DialogClose>
                  <DialogClose asChild>
                    <Link
                      to="/#how-it-works"
                      className="rounded-lg p-2 hover:bg-background"
                    >
                      How it works
                    </Link>
                  </DialogClose>
                  <DialogClose asChild>
                    <Link
                      to="/#owners"
                      className="rounded-lg p-2 hover:bg-background"
                    >
                      For owners
                    </Link>
                  </DialogClose>
                  <Suspense fallback={null}>
                    <AccountLinks mobileMenu />
                  </Suspense>
                </nav>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
