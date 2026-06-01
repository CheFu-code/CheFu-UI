// src/user-dropdown/CheFuUserDropdown.tsx
import { ChevronDown, ExternalLink, LogOut, UserRound } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState
} from "react";

// src/user-dropdown/utils.ts
function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}
function getInitials(user) {
  const source = user.displayName || user.email || "CheFu user";
  const parts = source.replace(/@.*/, "").split(/\s|\.|_|-/).filter(Boolean);
  if (parts.length === 0) {
    return "C";
  }
  return parts.slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
}
function getActionKey(action, index) {
  var _a;
  return `${(_a = action.href) != null ? _a : "action"}-${action.label}-${index}`;
}

// src/user-dropdown/ActionContent.tsx
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function ActionContent({
  children,
  danger,
  description,
  icon: Icon,
  muted
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    Icon ? /* @__PURE__ */ jsx(
      "span",
      {
        className: cx(
          "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] transition group-hover:bg-white/[0.1]",
          danger ? "text-rose-200" : "text-slate-200"
        ),
        children: /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true", className: "h-4 w-4" })
      }
    ) : null,
    /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsx("span", { className: cx("block truncate", muted && "text-slate-400"), children }),
      description ? /* @__PURE__ */ jsx("span", { className: "mt-0.5 block truncate text-xs font-normal text-slate-500", children: description }) : null
    ] })
  ] });
}

// src/user-dropdown/styles.ts
var variantClasses = {
  cyan: {
    avatar: "from-cyan-300 to-emerald-300 text-slate-950",
    focus: "focus-visible:ring-cyan-300/60",
    hover: "hover:border-cyan-300/45 hover:bg-cyan-300/10",
    icon: "text-cyan-200"
  },
  neutral: {
    avatar: "from-slate-100 to-slate-300 text-slate-950",
    focus: "focus-visible:ring-slate-200/50",
    hover: "hover:border-white/25 hover:bg-white/10",
    icon: "text-slate-200"
  },
  purple: {
    avatar: "from-fuchsia-300 to-violet-300 text-slate-950",
    focus: "focus-visible:ring-fuchsia-300/60",
    hover: "hover:border-fuchsia-300/45 hover:bg-fuchsia-300/10",
    icon: "text-fuchsia-200"
  }
};

// src/user-dropdown/CheFuUserDropdown.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function CheFuUserDropdown({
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
  variant = "cyan"
}) {
  const [open, setOpen] = useState(false);
  const [pendingActionKey, setPendingActionKey] = useState(null);
  const focusTargetOnOpenRef = useRef(null);
  const menuId = useId();
  const menuRef = useRef(null);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const tone = variantClasses[variant];
  const displayName = user.displayName || user.email || "CheFu user";
  const email = user.email || "Signed in";
  const triggerId = `${menuId}-trigger`;
  const triggerLabel = `${open ? "Close" : "Open"} account menu for ${displayName}`;
  const getMenuItems = () => {
    var _a, _b;
    return Array.from(
      (_b = (_a = menuRef.current) == null ? void 0 : _a.querySelectorAll('[role="menuitem"]')) != null ? _b : []
    ).filter(
      (item) => item.getAttribute("aria-disabled") !== "true" && !item.hasAttribute("disabled")
    );
  };
  const focusMenuItem = (target) => {
    const items = getMenuItems();
    const item = target === "last" ? items[items.length - 1] : items[0];
    item == null ? void 0 : item.focus();
  };
  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event) => {
      var _a;
      if (!((_a = rootRef.current) == null ? void 0 : _a.contains(event.target))) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      var _a;
      if (event.key === "Escape") {
        setOpen(false);
        (_a = triggerRef.current) == null ? void 0 : _a.focus();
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
  const closeAfterAction = async (handler, actionKey) => {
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
  const onTriggerKeyDown = (event) => {
    const focusWhenOpen = (target) => {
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
  const onMenuKeyDown = (event) => {
    var _a, _b, _c, _d;
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      (_a = triggerRef.current) == null ? void 0 : _a.focus();
      return;
    }
    const items = getMenuItems();
    if (items.length === 0) {
      return;
    }
    const currentIndex = items.indexOf(document.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const fallbackIndex = event.key === "ArrowDown" ? 0 : items.length - 1;
      const nextIndex = currentIndex === -1 ? fallbackIndex : event.key === "ArrowDown" ? (currentIndex + 1) % items.length : (currentIndex - 1 + items.length) % items.length;
      (_b = items[nextIndex]) == null ? void 0 : _b.focus();
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      (_c = items[0]) == null ? void 0 : _c.focus();
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      (_d = items[items.length - 1]) == null ? void 0 : _d.focus();
    }
  };
  return /* @__PURE__ */ jsxs2("div", { ref: rootRef, className: cx("relative inline-flex", className), children: [
    /* @__PURE__ */ jsxs2(
      "button",
      {
        "aria-controls": open ? menuId : void 0,
        "aria-expanded": open,
        "aria-haspopup": "menu",
        "aria-label": triggerLabel,
        className: cx(
          "group flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-2 py-2 text-left text-white shadow-sm shadow-black/15 outline-none transition duration-150",
          tone.hover,
          tone.focus,
          "focus-visible:ring-2",
          triggerClassName
        ),
        onClick: () => {
          focusTargetOnOpenRef.current = null;
          setOpen((value) => !value);
        },
        id: triggerId,
        onKeyDown: onTriggerKeyDown,
        ref: triggerRef,
        type: "button",
        children: [
          /* @__PURE__ */ jsx2(
            "span",
            {
              className: cx(
                "grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-xs font-bold shadow-inner ring-1 ring-white/15",
                tone.avatar
              ),
              children: user.photoURL ? /* @__PURE__ */ jsx2(
                "img",
                {
                  alt: "",
                  className: "h-full w-full object-cover",
                  loading: "lazy",
                  src: user.photoURL
                }
              ) : getInitials(user)
            }
          ),
          showUserDetails ? /* @__PURE__ */ jsxs2("span", { className: "min-w-0 pr-1", children: [
            /* @__PURE__ */ jsx2("span", { className: "block max-w-36 truncate text-sm font-semibold leading-4", children: displayName }),
            /* @__PURE__ */ jsx2("span", { className: "block max-w-36 truncate text-[11px] leading-4 text-slate-400", children: email })
          ] }) : null,
          /* @__PURE__ */ jsx2(
            ChevronDown,
            {
              "aria-hidden": "true",
              className: cx(
                "h-4 w-4 shrink-0 text-slate-400 transition",
                open && "rotate-180 text-white"
              )
            }
          )
        ]
      }
    ),
    open ? /* @__PURE__ */ jsxs2(
      "div",
      {
        className: cx(
          "absolute z-50 max-h-[min(30rem,calc(100dvh-5rem))] w-72 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#0b1220]/95 text-white shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur-xl",
          align === "right" ? "right-0" : "left-0",
          menuPlacement === "top" ? "bottom-full mb-3" : "top-full mt-3"
        ),
        "aria-labelledby": triggerId,
        id: menuId,
        onKeyDown: onMenuKeyDown,
        ref: menuRef,
        role: "menu",
        children: [
          /* @__PURE__ */ jsx2("div", { className: "border-b border-white/10 bg-white/[0.04] p-4", children: /* @__PURE__ */ jsxs2("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx2(
              "span",
              {
                className: cx(
                  "grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-sm font-bold ring-1 ring-white/15",
                  tone.avatar
                ),
                children: user.photoURL ? /* @__PURE__ */ jsx2(
                  "img",
                  {
                    alt: "",
                    className: "h-full w-full object-cover",
                    loading: "lazy",
                    src: user.photoURL
                  }
                ) : getInitials(user)
              }
            ),
            /* @__PURE__ */ jsxs2("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsx2("p", { className: "truncate text-sm font-semibold", children: displayName }),
              /* @__PURE__ */ jsx2("p", { className: "truncate text-xs text-slate-400", children: email })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxs2("div", { className: "p-2", children: [
            accountHref ? /* @__PURE__ */ jsxs2(
              "a",
              {
                className: cx(
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10",
                  tone.focus,
                  "focus-visible:outline-none focus-visible:ring-2"
                ),
                href: accountHref,
                onClick: () => setOpen(false),
                role: "menuitem",
                children: [
                  /* @__PURE__ */ jsx2(ActionContent, { icon: UserRound, children: accountLabel }),
                  /* @__PURE__ */ jsx2(
                    ExternalLink,
                    {
                      "aria-hidden": "true",
                      className: "ml-auto h-3.5 w-3.5 text-slate-500"
                    }
                  )
                ]
              }
            ) : null,
            actions.map((action, index) => {
              const actionKey = getActionKey(action, index);
              const actionPending = pendingActionKey === actionKey;
              const actionDisabled = action.disabled || actionPending;
              const itemClassName = cx(
                "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                action.danger ? "text-rose-200 hover:bg-rose-500/10" : "text-slate-100 hover:bg-white/10",
                actionDisabled && "cursor-not-allowed opacity-50",
                tone.focus,
                "focus-visible:outline-none focus-visible:ring-2"
              );
              if (action.href) {
                return /* @__PURE__ */ jsx2(
                  "a",
                  {
                    "aria-disabled": actionDisabled || void 0,
                    className: itemClassName,
                    href: actionDisabled ? void 0 : action.href,
                    onClick: (event) => {
                      if (actionDisabled) {
                        event.preventDefault();
                        return;
                      }
                      setOpen(false);
                    },
                    role: "menuitem",
                    children: /* @__PURE__ */ jsx2(
                      ActionContent,
                      {
                        danger: action.danger,
                        description: action.description,
                        icon: action.icon,
                        muted: actionPending,
                        children: action.label
                      }
                    )
                  },
                  actionKey
                );
              }
              return /* @__PURE__ */ jsx2(
                "button",
                {
                  "aria-busy": actionPending || void 0,
                  className: itemClassName,
                  disabled: actionDisabled,
                  onClick: () => closeAfterAction(action.onClick, actionKey),
                  role: "menuitem",
                  type: "button",
                  children: /* @__PURE__ */ jsx2(
                    ActionContent,
                    {
                      danger: action.danger,
                      description: action.description,
                      icon: action.icon,
                      muted: actionPending,
                      children: action.label
                    }
                  )
                },
                actionKey
              );
            })
          ] }),
          onSignOut ? /* @__PURE__ */ jsx2("div", { className: "border-t border-white/10 p-2", children: /* @__PURE__ */ jsx2(
            "button",
            {
              className: cx(
                "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10",
                tone.focus,
                "focus-visible:outline-none focus-visible:ring-2 disabled:cursor-wait disabled:opacity-60"
              ),
              disabled: pendingSignOut || pendingActionKey === "sign-out",
              onClick: () => closeAfterAction(onSignOut, "sign-out"),
              role: "menuitem",
              type: "button",
              children: /* @__PURE__ */ jsx2(
                ActionContent,
                {
                  danger: true,
                  icon: LogOut,
                  muted: pendingSignOut || pendingActionKey === "sign-out",
                  children: pendingSignOut ? "Signing out..." : signOutLabel
                }
              )
            }
          ) }) : null
        ]
      }
    ) : null
  ] });
}
export {
  CheFuUserDropdown
};
