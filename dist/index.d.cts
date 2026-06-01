import * as react_jsx_runtime from 'react/jsx-runtime';
import { LucideIcon } from 'lucide-react';

type CheFuUserDropdownVariant = "cyan" | "neutral" | "purple";
type CheFuUserDropdownUser = {
    displayName?: string | null;
    email?: string | null;
    photoURL?: string | null;
};
type CheFuUserDropdownAction = {
    danger?: boolean;
    description?: string;
    disabled?: boolean;
    href?: string;
    icon?: LucideIcon;
    label: string;
    onClick?: () => Promise<void> | void;
};
type CheFuUserDropdownProps = {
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

declare function CheFuUserDropdown({ accountHref, accountLabel, actions, align, className, menuPlacement, onSignOut, pendingSignOut, showUserDetails, signOutLabel, triggerClassName, user, variant, }: CheFuUserDropdownProps): react_jsx_runtime.JSX.Element;

export { CheFuUserDropdown, type CheFuUserDropdownAction, type CheFuUserDropdownProps, type CheFuUserDropdownUser, type CheFuUserDropdownVariant };
