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
  useId,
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
  danger,
  description,
  icon: Icon,
  muted,
}: {
  children: ReactNode;
  danger?: boolean;
  description?: string;
  icon?: LucideIcon;
  muted?: boolean;
}) {
  return (
    <>
      {Icon ? (
        <span
          className={cx(
            "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] transition group-hover:bg-white/[0.1]",
            danger ? "text-rose-200" : "text-slate-200",
          )}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className={cx("block truncate", muted && "text-slate-400")}>
          {children}
        </span>
        {description ? (
          <span className="mt-0.5 block truncate text-xs font-normal text-slate-500">
            {description}
          </span>
        ) : null}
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
  showUserDetails = false,
  signOutLabel = "Sign out",
  triggerClassName,
  user,
  variant = "cyan",
}: CheFuUserDropdownProps) {
  const [open, setOpen] = useState(false);
  const [pendingActionKey, setPendingActionKey] = useState<string | null>(null);
  const focusTargetOnOpenRef = useRef<"first" | "last" | null>(null);
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const tone = variantClasses[variant];
  const displayName = user.displayName || user.email || "CheFu user";
  const email = user.email || "Signed in";
  const triggerId = `${menuId}-trigger`;
  const triggerLabel = `${open ? "Close" : "Open"} account menu for ${displayName}`;

  const getMenuItems = () =>
    Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    ).filter(
      (item) =>
        item.getAttribute("aria-disabled") !== "true" &&
        !item.hasAttribute("disabled"),
    );

  const focusMenuItem = (target: "first" | "last") => {
    const items = getMenuItems();
    const item = target === "last" ? items[items.length - 1] : items[0];
    item?.focus();
  };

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
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !focusTargetOnOpenRef.current) {
      return;
    }

    const target = focusTargetOnOpenRef.current;
    focusTargetOnOpenRef.current = null;

    const frame = window.requestAnimationFrame(() => {
      focusMenuItem(target);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const closeAfterAction = async (
    handler: (() => Promise<void> | void) | undefined,
    actionKey: string,
  ) => {
    if (!handler) {
      setOpen(false);
      return;
    }

    setPendingActionKey(actionKey);

    try {
      await handler();
      setOpen(false);
    } finally {
      setPendingActionKey(null);
    }
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const focusWhenOpen = (target: "first" | "last") => {
      focusTargetOnOpenRef.current = target;

      if (open) {
        focusTargetOnOpenRef.current = null;
        window.requestAnimationFrame(() => focusMenuItem(target));
        return;
      }

      setOpen(true);
    };

    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      focusWhenOpen("first");
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusWhenOpen("last");
    }
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    const items = getMenuItems();

    if (items.length === 0) {
      return;
    }

    const currentIndex = items.indexOf(document.activeElement as HTMLElement);

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const fallbackIndex = event.key === "ArrowDown" ? 0 : items.length - 1;
      const nextIndex =
        currentIndex === -1
          ? fallbackIndex
          : event.key === "ArrowDown"
            ? (currentIndex + 1) % items.length
            : (currentIndex - 1 + items.length) % items.length;

      items[nextIndex]?.focus();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  return (
    <div ref={rootRef} className={cx("relative inline-flex", className)}>
      <button
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={triggerLabel}
        className={cx(
          "group flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-2 py-2 text-left text-white shadow-sm shadow-black/15 outline-none transition duration-150",
          tone.hover,
          tone.focus,
          "focus-visible:ring-2",
          triggerClassName,
        )}
        onClick={() => {
          focusTargetOnOpenRef.current = null;
          setOpen((value) => !value);
        }}
        id={triggerId}
        onKeyDown={onTriggerKeyDown}
        ref={triggerRef}
        type="button"
      >
        <span
          className={cx(
            "grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-xs font-bold shadow-inner ring-1 ring-white/15",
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
        {showUserDetails ? (
          <span className="min-w-0 pr-1">
            <span className="block max-w-36 truncate text-sm font-semibold leading-4">
              {displayName}
            </span>
            <span className="block max-w-36 truncate text-[11px] leading-4 text-slate-400">
              {email}
            </span>
          </span>
        ) : null}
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
            "absolute z-50 max-h-[min(30rem,calc(100dvh-5rem))] w-72 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#0b1220]/95 text-white shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur-xl",
            align === "right" ? "right-0" : "left-0",
            menuPlacement === "top" ? "bottom-full mb-3" : "top-full mt-3",
          )}
          aria-labelledby={triggerId}
          id={menuId}
          onKeyDown={onMenuKeyDown}
          ref={menuRef}
          role="menu"
        >
          <div className="border-b border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <span
                className={cx(
                  "grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-sm font-bold ring-1 ring-white/15",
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
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10",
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

            {actions.map((action, index) => {
              const actionKey = `${action.href ?? "action"}-${action.label}-${index}`;
              const actionPending = pendingActionKey === actionKey;
              const actionDisabled = action.disabled || actionPending;
              const itemClassName = cx(
                "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                action.danger
                  ? "text-rose-200 hover:bg-rose-500/10"
                  : "text-slate-100 hover:bg-white/10",
                actionDisabled && "cursor-not-allowed opacity-50",
                tone.focus,
                "focus-visible:outline-none focus-visible:ring-2",
              );

              if (action.href) {
                return (
                  <a
                    aria-disabled={actionDisabled || undefined}
                    className={itemClassName}
                    href={actionDisabled ? undefined : action.href}
                    key={actionKey}
                    onClick={(event) => {
                      if (actionDisabled) {
                        event.preventDefault();
                        return;
                      }
                      setOpen(false);
                    }}
                    role="menuitem"
                  >
                    <ActionContent
                      danger={action.danger}
                      description={action.description}
                      icon={action.icon}
                      muted={actionPending}
                    >
                      {action.label}
                    </ActionContent>
                  </a>
                );
              }

              return (
                <button
                  aria-busy={actionPending || undefined}
                  className={itemClassName}
                  disabled={actionDisabled}
                  key={actionKey}
                  onClick={() => closeAfterAction(action.onClick, actionKey)}
                  role="menuitem"
                  type="button"
                >
                  <ActionContent
                    danger={action.danger}
                    description={action.description}
                    icon={action.icon}
                    muted={actionPending}
                  >
                    {action.label}
                  </ActionContent>
                </button>
              );
            })}
          </div>

          {onSignOut ? (
            <div className="border-t border-white/10 p-2">
              <button
                className={cx(
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10",
                  tone.focus,
                  "focus-visible:outline-none focus-visible:ring-2 disabled:cursor-wait disabled:opacity-60",
                )}
                disabled={pendingSignOut || pendingActionKey === "sign-out"}
                onClick={() => closeAfterAction(onSignOut, "sign-out")}
                role="menuitem"
                type="button"
              >
                <ActionContent
                  danger
                  icon={LogOut}
                  muted={pendingSignOut || pendingActionKey === "sign-out"}
                >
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
