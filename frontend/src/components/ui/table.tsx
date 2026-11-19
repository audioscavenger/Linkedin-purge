import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Table (New York + Zinc). Table, THeader, THead, TRow, THeadCell, TBody,
 * TRow (body row), TCell render a data grid.
 */
export function Table(props: React.HTMLAttributes<HTMLTableElement>) {
  const { className, ...rest } = props;

  return <table className={cn("w-full text-sm", className)} {...rest} />;
}

export function THeader(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  const { className, ...rest } = props;

  return <thead className={cn("[&_tr]:border-b", className)} {...rest} />;
}

export function THead(props: React.HTMLAttributes<HTMLTableRowElement>) {
  const { className, ...rest } = props;

  return <tr className={cn(className)} {...rest} />;
}

export function TRow(props: React.HTMLAttributes<HTMLTableRowElement>) {
  const { className, ...rest } = props;

  return (
    <tr
      className={cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...rest}
    />
  );
}

export function THeadCell(
  props: React.ThHTMLAttributes<HTMLTableHeaderCellElement>
) {
  const { className, ...rest } = props;

  return (
    <th
      className={cn(
        "h-10 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...rest}
    />
  );
}

export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  const { className, ...rest } = props;

  return (
    <tbody className={cn("[&_tr]:last-child:border-0", className)} {...rest} />
  );
}

export function TCell(props: React.TdHTMLAttributes<HTMLTableDataCellElement>) {
  const { className, ...rest } = props;

  return (
    <td
      className={cn(
        "p-4 align-middle [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...rest}
    />
  );
}

export function Caption(props: React.HTMLAttributes<HTMLTableCaptionElement>) {
  const { className, ...rest } = props;

  return (
    <caption
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...rest}
    />
  );
}
