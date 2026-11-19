import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Tabs (New York + Zinc). Controlled tab strip with TabsList trigger buttons
 * and TabsContent panels. open/active state managed by caller via value/onValueChange.
 */
interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function Tabs(props: TabsProps) {
  const { className, children, ...rest } = props;

  return (
    <div className={cn(className)} {...rest}>
      {children}
    </div>
  );
}

interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function TabsList(props: TabsListProps) {
  const { className, children, ...rest } = props;

  return (
    <div
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md border bg-muted p-1 text-muted-foreground",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger(props: TabsTriggerProps) {
  const { className, value: _value, ...rest } = props;

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        className
      )}
      {...rest}
    />
  );
}

interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  children?: React.ReactNode;
}

export function TabsContent(props: TabsContentProps) {
  const { className, value: _value, children, ...rest } = props;

  return (
    <div
      className={cn(
        "mt-2 ring-offset-background focus:outline-none data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:zoom-in-90",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
