import type {
  CheFuUserDropdownAction,
  CheFuUserDropdownUser,
} from "./types";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function getInitials(user: CheFuUserDropdownUser) {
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

export function getActionKey(action: CheFuUserDropdownAction, index: number) {
  return `${action.href ?? "action"}-${action.label}-${index}`;
}
