"use client";

import {
  forwardRef,
  TableHTMLAttributes,
  ThHTMLAttributes,
  TdHTMLAttributes,
  HTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

export interface NeonTableProps extends TableHTMLAttributes<HTMLTableElement> {}

export const NeonTable = forwardRef<HTMLTableElement, NeonTableProps>(
  ({ className = "", children, ...props }, ref) => (
    <div className="overflow-x-auto">
      <table ref={ref} className={`data-table w-full ${className}`} {...props}>
        {children}
      </table>
    </div>
  )
);
NeonTable.displayName = "NeonTable";

export const NeonTableHeader = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(({ className = "", children, ...props }, ref) => (
  <thead ref={ref} className={className} {...props}>
    {children}
  </thead>
));
NeonTableHeader.displayName = "NeonTableHeader";

export const NeonTableBody = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(({ className = "", children, ...props }, ref) => (
  <tbody ref={ref} className={className} {...props}>
    {children}
  </tbody>
));
NeonTableBody.displayName = "NeonTableBody";

export const NeonTableRow = forwardRef<
  HTMLTableRowElement,
  ThHTMLAttributes<HTMLTableRowElement> & {
    clickable?: boolean;
    selected?: boolean;
  }
>(
  (
    { className = "", clickable = false, selected = false, children, ...props },
    ref
  ) => (
    <tr
      ref={ref}
      className={cn(
        "transition-colors",
        clickable && "cursor-pointer hover:bg-recessed",
        selected && "bg-recessed",
        className
      )}
      {...props}
    >
      {children}
    </tr>
  )
);
NeonTableRow.displayName = "NeonTableRow";

export const NeonTableHead = forwardRef<
  HTMLTableCellElement,
  ThHTMLAttributes<HTMLTableCellElement>
>(({ className = "", children, ...props }, ref) => (
  <th
    ref={ref}
    className={`text-left text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted pb-3 ${className}`}
    {...props}
  >
    {children}
  </th>
));
NeonTableHead.displayName = "NeonTableHead";

export const NeonTableCell = forwardRef<
  HTMLTableCellElement,
  TdHTMLAttributes<HTMLTableCellElement>
>(({ className = "", children, ...props }, ref) => (
  <td ref={ref} className={`py-3 text-body ${className}`} {...props}>
    {children}
  </td>
));
NeonTableCell.displayName = "NeonTableCell";

export const NeonTableFooter = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(({ className = "", children, ...props }, ref) => (
  <tfoot ref={ref} className={className} {...props}>
    {children}
  </tfoot>
));
NeonTableFooter.displayName = "NeonTableFooter";
