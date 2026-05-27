// src/user-dropdown.tsx
import {
  ChevronDown,
  ExternalLink,
  LogOut,
  UserRound
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState
} from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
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
function ActionContent({
  children,
  icon: Icon,
  muted
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    Icon ? /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true", className: "h-4 w-4" }) : null,
    /* @__PURE__ */ jsx("span", { className: cx("min-w-0 truncate", muted && "text-slate-400"), children })
  ] });
}
function CheFuUserDropdown({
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
  variant = "cyan"
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const tone = variantClasses[variant];
  const displayName = user.displayName || user.email || "CheFu user";
  const email = user.email || "Signed in";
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
  const closeAfterAction = async (handler) => {
    if (!handler) {
      setOpen(false);
      return;
    }
    await handler();
    setOpen(false);
  };
  const onTriggerKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };
  return /* @__PURE__ */ jsxs("div", { ref: rootRef, className: cx("relative", className), children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        "aria-expanded": open,
        "aria-haspopup": "menu",
        className: cx(
          "group flex min-h-11 items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-2 py-2 text-left text-white shadow-sm shadow-black/15 outline-none transition",
          tone.hover,
          tone.focus,
          "focus-visible:ring-2",
          triggerClassName
        ),
        onClick: () => setOpen((value) => !value),
        onKeyDown: onTriggerKeyDown,
        type: "button",
        children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: cx(
                "grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-xs font-bold shadow-inner",
                tone.avatar
              ),
              children: user.photoURL ? /* @__PURE__ */ jsx(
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
          /* @__PURE__ */ jsxs("span", { className: "hidden min-w-0 flex-col leading-tight sm:flex", children: [
            /* @__PURE__ */ jsx("span", { className: "max-w-36 truncate text-sm font-semibold", children: displayName }),
            /* @__PURE__ */ jsx("span", { className: "max-w-36 truncate text-xs text-slate-300", children: email })
          ] }),
          /* @__PURE__ */ jsx(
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
    open ? /* @__PURE__ */ jsxs(
      "div",
      {
        className: cx(
          "absolute z-50 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] text-white shadow-2xl shadow-black/40 ring-1 ring-white/5",
          align === "right" ? "right-0" : "left-0",
          menuPlacement === "top" ? "bottom-full mb-3" : "top-full mt-3"
        ),
        role: "menu",
        children: [
          /* @__PURE__ */ jsx("div", { className: "border-b border-white/10 bg-white/[0.04] p-4", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(
              "span",
              {
                className: cx(
                  "grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br text-sm font-bold",
                  tone.avatar
                ),
                children: user.photoURL ? /* @__PURE__ */ jsx(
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
            /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsx("p", { className: "truncate text-sm font-semibold", children: displayName }),
              /* @__PURE__ */ jsx("p", { className: "truncate text-xs text-slate-400", children: email })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "p-2", children: [
            accountHref ? /* @__PURE__ */ jsxs(
              "a",
              {
                className: cx(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10",
                  tone.focus,
                  "focus-visible:outline-none focus-visible:ring-2"
                ),
                href: accountHref,
                onClick: () => setOpen(false),
                role: "menuitem",
                children: [
                  /* @__PURE__ */ jsx(ActionContent, { icon: UserRound, children: accountLabel }),
                  /* @__PURE__ */ jsx(
                    ExternalLink,
                    {
                      "aria-hidden": "true",
                      className: "ml-auto h-3.5 w-3.5 text-slate-500"
                    }
                  )
                ]
              }
            ) : null,
            actions.map((action) => {
              const itemClassName = cx(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                action.danger ? "text-rose-200 hover:bg-rose-500/10" : "text-slate-100 hover:bg-white/10",
                action.disabled && "cursor-not-allowed opacity-50",
                tone.focus,
                "focus-visible:outline-none focus-visible:ring-2"
              );
              if (action.href) {
                return /* @__PURE__ */ jsx(
                  "a",
                  {
                    "aria-disabled": action.disabled || void 0,
                    className: itemClassName,
                    href: action.disabled ? void 0 : action.href,
                    onClick: (event) => {
                      if (action.disabled) {
                        event.preventDefault();
                        return;
                      }
                      setOpen(false);
                    },
                    role: "menuitem",
                    children: /* @__PURE__ */ jsx(ActionContent, { icon: action.icon, children: action.label })
                  },
                  action.label
                );
              }
              return /* @__PURE__ */ jsx(
                "button",
                {
                  className: itemClassName,
                  disabled: action.disabled,
                  onClick: () => closeAfterAction(action.onClick),
                  role: "menuitem",
                  type: "button",
                  children: /* @__PURE__ */ jsx(ActionContent, { icon: action.icon, children: action.label })
                },
                action.label
              );
            })
          ] }),
          onSignOut ? /* @__PURE__ */ jsx("div", { className: "border-t border-white/10 p-2", children: /* @__PURE__ */ jsx(
            "button",
            {
              className: cx(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10",
                tone.focus,
                "focus-visible:outline-none focus-visible:ring-2 disabled:cursor-wait disabled:opacity-60"
              ),
              disabled: pendingSignOut,
              onClick: () => closeAfterAction(onSignOut),
              role: "menuitem",
              type: "button",
              children: /* @__PURE__ */ jsx(ActionContent, { icon: LogOut, muted: pendingSignOut, children: pendingSignOut ? "Signing out..." : signOutLabel })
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
