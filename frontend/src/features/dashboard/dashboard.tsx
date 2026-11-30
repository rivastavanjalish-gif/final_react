import { BadgeCheck } from "lucide-react";
import { Badge } from "@/shared/components/ui/badge";
import { useRouteLoaderData } from "react-router-dom";
import type { DashboardData, Profile } from "./loader";
import { Link } from "react-router-dom";
import { CalendarDays, CircleUserRound, MailCheck } from "lucide-react";
import { Logo } from "@/shared/components/common/logo";
import { AccountForm } from "@/features/auth/components/account-form";
import { Logout } from "@/features/auth/components/logout";
import { ThemeToggle } from "@/shared/components/common/theme-menu";
import { Breadcrumbs } from "@/shared/components/common/breadcrumbs";
import { PageHeader } from "@/shared/components/common/page-header";
import { StatCard } from "@/shared/components/common/stat-card";
import { EmptyState } from "@/shared/components/common/states";
import { Avatar } from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { accountIcons, dashboardNames, dashboardSections } from "./config";
import { dashboardPath } from "./navigation";
import type { UserRole } from "./navigation";
import { DashboardNav, dashboardHref } from "./dashboard-nav";

const verification = {
  PENDING: {
    label: "Pending review",
    tone: "amber",
    description:
      "Your business details have been submitted. Sensitive owner actions require approval.",
  },
  APPROVED: {
    label: "Approved",
    tone: "green",
    description: "Your owner account has been approved.",
  },
  REJECTED: {
    label: "Review declined",
    tone: "red",
    description: "Sensitive owner actions remain restricted.",
  },
} as const;

export function Dashboard({
  role,
  section,
  content,
  pageTitle,
  pageDescription,
  staffSections,
  data,
}: {
  role: UserRole;
  section?: string;
  content?: React.ReactNode;
  pageTitle?: string;
  pageDescription?: string;
  staffSections?: string[];
  data?: DashboardData;
}) {
  const parentData = useRouteLoaderData(
    role === "ADMIN" ? "admin-dashboard" : "customer-dashboard",
  ) as DashboardData | undefined;
  const { profile, hasVenueWorkspace, venueCounts } = data ?? parentData!;
  const selected =
    dashboardSections[role].find(({ id }) => id === section) ??
    dashboardSections[role][0];
  const overview = selected.id === "overview";
  const title = overview
    ? `Welcome, ${profile.name.split(/\s+/)[0]}`
    : selected.label;
  const description = overview
    ? "Here’s your PitchMate account at a glance."
    : selected.id === "settings"
      ? "Manage your account and sign-in details."
      : selected.id === "profile"
        ? "Update your name and contact details."
        : "This section will open in a future release.";

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 py-2 backdrop-blur lg:hidden">
        <Logo />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Logout />
        </div>
      </div>
      <DashboardNav
        role={role}
        selected={selected.id}
        allowed={staffSections}
      />
      <div className="min-w-0">
        <header className="sticky top-0 z-30 hidden h-[4.5rem] items-center justify-between gap-3 border-b border-border bg-surface/95 px-8 backdrop-blur lg:flex">
          <span className="font-bold">{dashboardNames[role]}</span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="flex min-w-0 items-center gap-2 border-l border-border pl-3">
              <Avatar name={profile.name} />
              <span className="max-w-[12rem] truncate text-sm font-bold">
                {profile.name}
              </span>
            </div>
            <Logout />
          </div>
        </header>
        <main
          id="main-content"
          className="mx-auto max-w-[78rem] px-5 py-8 sm:px-8 lg:py-10"
        >
          <Breadcrumbs
            items={
              overview
                ? [{ label: dashboardNames[role] }]
                : [
                    { label: dashboardNames[role], href: dashboardPath[role] },
                    { label: selected.label },
                  ]
            }
          />
          <PageHeader
            title={pageTitle ?? title}
            description={pageDescription ?? description}
          />
          {content ??
            (overview ? (
              <Overview
                profile={profile}
                hasVenueWorkspace={hasVenueWorkspace}
                venueCounts={venueCounts}
              />
            ) : selected.id === "profile" || selected.id === "settings" ? (
              <AccountSettings
                profile={profile}
                settings={selected.id === "settings"}
              />
            ) : (
              <EmptyState
                title={selected.label}
                description={
                  role === "OWNER" &&
                  profile.ownerProfile?.verificationStatus !== "APPROVED"
                    ? "This feature is planned for a future release and requires owner approval."
                    : "This feature is planned for a future release."
                }
                icon={selected.icon}
              />
            ))}
        </main>
      </div>
    </div>
  );
}

function Overview({
  profile,
  hasVenueWorkspace,
  venueCounts,
}: {
  profile: Profile;
  hasVenueWorkspace: boolean;
  venueCounts?: DashboardData["venueCounts"];
}) {
  if (profile.role === "OWNER" && profile.ownerProfile) {
    const status = verification[profile.ownerProfile.verificationStatus];
    return (
      <div className="grid gap-5">
        <Card className="p-6">
          <div className="flex flex-wrap items-center gap-3">
            <BadgeCheck size={23} className="text-brand-dot" />
            <h2 className="text-xl font-extrabold">Owner verification</h2>
            <Badge tone={status.tone}>{status.label}</Badge>
          </div>
          <p className="mt-3 text-muted">{status.description}</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">Business name</dt>
              <dd className="font-bold">{profile.ownerProfile.businessName}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Business phone</dt>
              <dd className="font-bold">
                {profile.ownerProfile.businessPhone}
              </dd>
            </div>
          </dl>
        </Card>
        {venueCounts && (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                label="Active venue records"
                value={venueCounts[0]}
                icon={accountIcons.business}
              />
              <StatCard
                label="Published venues"
                value={venueCounts[1]}
                icon={accountIcons.verification}
              />
              <StatCard
                label="Venues in review"
                value={venueCounts[2]}
                icon={CalendarDays}
              />
            </div>
            <div>
              <Button asChild>
                <Link to="/owner/venues">Manage venues</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    );
  }
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Email status" value="Verified" icon={MailCheck} />
        <StatCard label="Account type" value="Player" icon={CircleUserRound} />
      </div>
      <EmptyState
        title="Your bookings"
        description="See your upcoming reservations and recent booking history."
        icon={CalendarDays}
      />
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/turfs">Explore cricket turfs</Link>
        </Button>
        {hasVenueWorkspace && (
          <Button asChild variant="outline">
            <Link to="/owner/calendar">Venue workspace</Link>
          </Button>
        )}
        <Button asChild variant="outline">
          <Link to={dashboardHref(profile.role, "profile")}>Edit profile</Link>
        </Button>
      </div>
    </div>
  );
}

function AccountSettings({
  profile,
  settings,
}: {
  profile: Profile;
  settings: boolean;
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {(!settings || profile.role !== "CUSTOMER") && (
        <Card className="p-6">
          <h2 className="mb-4 text-xl font-extrabold">Personal details</h2>
          <p className="mb-4 break-all text-sm text-muted">{profile.email}</p>
          <AccountForm
            mode="profile"
            initialValues={{ name: profile.name, phone: profile.phone ?? "" }}
          />
        </Card>
      )}
      {settings && (
        <Card className="p-6">
          <h2 className="text-xl font-extrabold">Change password</h2>
          <p className="mt-1 mb-4 text-sm text-muted">
            Changing your password signs you out on every device.
          </p>
          <AccountForm mode="change-password" />
        </Card>
      )}
    </div>
  );
}
