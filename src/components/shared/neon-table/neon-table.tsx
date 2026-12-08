"use client";

import { ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";
import {
  Table as BaseTable,
  TableBody as BaseTableBody,
  TableCaption as BaseTableCaption,
  TableCell as BaseTableCell,
  TableFooter as BaseTableFooter,
  TableHead as BaseTableHead,
  TableHeader as BaseTableHeader,
  TableRow as BaseTableRow,
} from "@/components/ui/table";

/*
 * `.data-table` lives in `@layer components`, so shadcn's utilities (h-10,
 * px-2, p-2, bg-muted/50, …) would override it. The Neon table look is
 * expressed as utilities so it wins the `cn()` merge. shadcn's `border-b`
 * dividers pick up the global `border-border-default` color.
 */

/* --------------------------------- Table ---------------------------------- */

export type NeonTableProps = ComponentPropsWithoutRef<typeof BaseTable>;

export const NeonTable = forwardRef<HTMLTableElement, NeonTableProps>(
  ({ className = "", ...props }, ref) => (
    <BaseTable
      ref={ref}
      className={cn("border-collapse", className)}
      {...props}
    />
  )
);
NeonTable.displayName = "NeonTable";

/* --------------------------------- Header --------------------------------- */

export type NeonTableHeaderProps = ComponentPropsWithoutRef<
  typeof BaseTableHeader
>;

export const NeonTableHeader = forwardRef<
  HTMLTableSectionElement,
  NeonTableHeaderProps
>(({ className = "", ...props }, ref) => (
  <BaseTableHeader ref={ref} className={className} {...props} />
));
NeonTableHeader.displayName = "NeonTableHeader";

/* ---------------------------------- Body ---------------------------------- */

export type NeonTableBodyProps = ComponentPropsWithoutRef<typeof BaseTableBody>;

export const NeonTableBody = forwardRef<
  HTMLTableSectionElement,
  NeonTableBodyProps
>(({ className = "", ...props }, ref) => (
  <BaseTableBody
    ref={ref}
    className={cn("[&>tr]:h-14", className)}
    {...props}
  />
));
NeonTableBody.displayName = "NeonTableBody";

/* ---------------------------------- Row ----------------------------------- */

export interface NeonTableRowProps
  extends ComponentPropsWithoutRef<typeof BaseTableRow> {
  clickable?: boolean;
  selected?: boolean;
}

export const NeonTableRow = forwardRef<HTMLTableRowElement, NeonTableRowProps>(
  (
    { className = "", clickable = false, selected = false, ...props },
    ref
  ) => (
    <BaseTableRow
      ref={ref}
      data-state={selected ? "selected" : undefined}
      className={cn(
        "duration-150 hover:bg-transparent data-[state=selected]:bg-recessed",
        clickable && "cursor-pointer hover:bg-recessed",
        className
      )}
      {...props}
    />
  )
);
NeonTableRow.displayName = "NeonTableRow";

/* ---------------------------------- Head ---------------------------------- */

export type NeonTableHeadProps = ComponentPropsWithoutRef<typeof BaseTableHead>;

export const NeonTableHead = forwardRef<HTMLTableCellElement, NeonTableHeadProps>(
  ({ className = "", ...props }, ref) => (
    <BaseTableHead
      ref={ref}
      className={cn(
        "h-auto px-4 py-3 font-sans text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase",
        className
      )}
      {...props}
    />
  )
);
NeonTableHead.displayName = "NeonTableHead";

/* ---------------------------------- Cell ---------------------------------- */

export type NeonTableCellProps = ComponentPropsWithoutRef<typeof BaseTableCell>;

export const NeonTableCell = forwardRef<HTMLTableCellElement, NeonTableCellProps>(
  ({ className = "", ...props }, ref) => (
    <BaseTableCell
      ref={ref}
      className={cn("px-4 py-3 text-text-primary", className)}
      {...props}
    />
  )
);
NeonTableCell.displayName = "NeonTableCell";

/* --------------------------------- Footer --------------------------------- */

export type NeonTableFooterProps = ComponentPropsWithoutRef<
  typeof BaseTableFooter
>;

export const NeonTableFooter = forwardRef<
  HTMLTableSectionElement,
  NeonTableFooterProps
>(({ className = "", ...props }, ref) => (
  <BaseTableFooter
    ref={ref}
    className={cn("bg-transparent", className)}
    {...props}
  />
));
NeonTableFooter.displayName = "NeonTableFooter";

/* --------------------------------- Caption -------------------------------- */

export type NeonTableCaptionProps = ComponentPropsWithoutRef<
  typeof BaseTableCaption
>;

export const NeonTableCaption = forwardRef<
  HTMLTableCaptionElement,
  NeonTableCaptionProps
>(({ className = "", ...props }, ref) => (
  <BaseTableCaption
    ref={ref}
    className={cn("helper-text", className)}
    {...props}
  />
));
NeonTableCaption.displayName = "NeonTableCaption";
