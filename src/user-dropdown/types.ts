import type { LucideIcon } from "lucide-react";

export type CheFuUserDropdownVariant = "cyan" | "neutral" | "purple";

export type CheFuUserDropdownUser = {
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
};

export type CheFuUserDropdownAction = {
  danger?: boolean;
  description?: string;
  disabled?: boolean;
  href?: string;
  icon?: LucideIcon;
  label: string;
  onClick?: () => Promise<void> | void;
};

export type CheFuUserDropdownProps = {
  accountHref?: string;
  accountLabel?: string;
  actions?: CheFuUserDropdownAction[];
  align?: "left" | "right";
  className?: string;
  menuPlacement?: "top" | "bottom";
  onSignOut?: () => Promise<void> | void;
  pendingSignOut?: boolean;
  showUserDetails?: boolean;
  signOutLabel?: string;
  triggerClassName?: string;
  user: CheFuUserDropdownUser;
  variant?: CheFuUserDropdownVariant;
};
