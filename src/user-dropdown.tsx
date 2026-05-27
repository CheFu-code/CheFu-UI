"use client";

import {
  ChevronDown,
  ExternalLink,
  LogOut,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type CheFuUserDropdownUser = {
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
};

export type CheFuUserDropdownAction = {
  danger?: boolean;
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
  signOutLabel?: string;
  triggerClassName?: string;
  user: CheFuUserDropdownUser;
  variant?: "cyan" | "neutral" | "purple";
};

const variantClasses = {
  cyan: {
    avatar: "from-cyan-300 to-emerald-300 text-slate-950",
    focus: "focus-visible:ring-cyan-300/60",
    hover: "hover:border-cyan-300/45 hover:bg-cyan-300/10",
    icon: "text-cyan-200",
  },
  neutral: {
    avatar: "from-slate-100 to-slate-300 text-slate-950",
    focus: "focus-visible:ring-slate-200/50",
    hover: "hover:border-white/25 hover:bg-white/10",
    icon: "text-slate-200",
  },
  purple: {
    avatar: "from-fuchsia-300 to-violet-300 text-slate-950",
    focus: "focus-visible:ring-fuchsia-300/60",
    hover: "hover:border-fuchsia-300/45 hover:bg-fuchsia-300/10",
    icon: "text-fuchsia-200",
  },
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function getInitials(user: CheFuUserDropdownUser) {
  const source = user.displayName || user.email || "CheFu user";
  const parts = source
    .replace(/@.*/, "")
    .split(/\s|\.|_|-/)
    .filter(Boolean);

  if (parts.length === 0) {
    return "C";
  }

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function ActionContent({
  children,
  icon: Icon,
  muted,
}: {
  children: ReactNode;
  icon?: LucideIcon;
  muted?: boolean;
}) {
  return (
    <>
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4" /> : null}
      <span className={cx("min-w-0 truncate", muted && "text-slate-400")}>
        {children}
      </span>
    </>
  );
}

export function CheFuUserDropdown({
  accountHref,
  accountLabel = "Manage account",
  actions = [],
  align = "right",
  className,
  menuPlacement = "bottom",
  onSignOut,
  pendingSignOut = false,
  signOutLabel = "Sign out",
  triggerClassName,
  user,
  variant = "cyan",
}: CheFuUserDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tone = variantClasses[variant];
  const displayName = user.displayName || user.email || "CheFu user";
  const email = user.email || "Signed in";

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeAfterAction = async (handler?: () => Promise<void> | void) => {
    if (!handler) {
      setOpen(false);
      return;
    }

    await handler();
    setOpen(false);
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div ref={rootRef} className={cx("relative", className)}>
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        className={cx(
          "group flex min-h-11 items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-2 py-2 text-left text-white shadow-sm shadow-black/15 outline-none transition",
          tone.hover,
          tone.focus,
          "focus-visible:ring-2",
          triggerClassName,
        )}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onTriggerKeyDown}
        type="button"
      >
        <span
          className={cx(
            "grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-xs font-bold shadow-inner",
            tone.avatar,
          )}
        >
          {user.photoURL ? (
            <img
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
              src={user.photoURL}
            />
          ) : (
            getInitials(user)
          )}
        </span>
        <span className="hidden min-w-0 flex-col leading-tight sm:flex">
          <span className="max-w-36 truncate text-sm font-semibold">
            {displayName}
          </span>
          <span className="max-w-36 truncate text-xs text-slate-300">{email}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cx(
            "h-4 w-4 shrink-0 text-slate-400 transition",
            open && "rotate-180 text-white",
          )}
        />
      </button>

      {open ? (
        <div
          className={cx(
            "absolute z-50 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] text-white shadow-2xl shadow-black/40 ring-1 ring-white/5",
            align === "right" ? "right-0" : "left-0",
            menuPlacement === "top" ? "bottom-full mb-3" : "top-full mt-3",
          )}
          role="menu"
        >
          <div className="border-b border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <span
                className={cx(
                  "grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-sm font-bold",
                  tone.avatar,
                )}
              >
                {user.photoURL ? (
                  <img
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                    src={user.photoURL}
                  />
                ) : (
                  getInitials(user)
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{displayName}</p>
                <p className="truncate text-xs text-slate-400">{email}</p>
              </div>
            </div>
          </div>

          <div className="p-2">
            {accountHref ? (
              <a
                className={cx(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10",
                  tone.focus,
                  "focus-visible:outline-none focus-visible:ring-2",
                )}
                href={accountHref}
                onClick={() => setOpen(false)}
                role="menuitem"
              >
                <ActionContent icon={UserRound}>{accountLabel}</ActionContent>
                <ExternalLink
                  aria-hidden="true"
                  className="ml-auto h-3.5 w-3.5 text-slate-500"
                />
              </a>
            ) : null}

            {actions.map((action) => {
              const itemClassName = cx(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                action.danger
                  ? "text-rose-200 hover:bg-rose-500/10"
                  : "text-slate-100 hover:bg-white/10",
                action.disabled && "cursor-not-allowed opacity-50",
                tone.focus,
                "focus-visible:outline-none focus-visible:ring-2",
              );

              if (action.href) {
                return (
                  <a
                    aria-disabled={action.disabled || undefined}
                    className={itemClassName}
                    href={action.disabled ? undefined : action.href}
                    key={action.label}
                    onClick={(event) => {
                      if (action.disabled) {
                        event.preventDefault();
                        return;
                      }
                      setOpen(false);
                    }}
                    role="menuitem"
                  >
                    <ActionContent icon={action.icon}>{action.label}</ActionContent>
                  </a>
                );
              }

              return (
                <button
                  className={itemClassName}
                  disabled={action.disabled}
                  key={action.label}
                  onClick={() => closeAfterAction(action.onClick)}
                  role="menuitem"
                  type="button"
                >
                  <ActionContent icon={action.icon}>{action.label}</ActionContent>
                </button>
              );
            })}
          </div>

          {onSignOut ? (
            <div className="border-t border-white/10 p-2">
              <button
                className={cx(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10",
                  tone.focus,
                  "focus-visible:outline-none focus-visible:ring-2 disabled:cursor-wait disabled:opacity-60",
                )}
                disabled={pendingSignOut}
                onClick={() => closeAfterAction(onSignOut)}
                role="menuitem"
                type="button"
              >
                <ActionContent icon={LogOut} muted={pendingSignOut}>
                  {pendingSignOut ? "Signing out..." : signOutLabel}
                </ActionContent>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
