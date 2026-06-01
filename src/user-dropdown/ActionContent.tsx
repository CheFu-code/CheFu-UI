import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "./utils";

type ActionContentProps = {
  children: ReactNode;
  danger?: boolean;
  description?: string;
  icon?: LucideIcon;
  muted?: boolean;
};

export function ActionContent({
  children,
  danger,
  description,
  icon: Icon,
  muted,
}: ActionContentProps) {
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
