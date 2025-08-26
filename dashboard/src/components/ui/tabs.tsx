"use client";

import * as React from "react";

type TabsContextValue = {
  value: string;
  setValue: (v: string) => void;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

export function Tabs({ defaultValue, value: controlled, onValueChange, className, children }:{
  defaultValue?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  className?: string;
  children?: React.ReactNode;
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const isControlled = controlled !== undefined;
  const value = isControlled ? controlled! : internal;
  const setValue = (v: string) => {
    if (!isControlled) setInternal(v);
    onValueChange?.(v);
  };

  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["inline-flex rounded-md p-1 gap-1", className].filter(Boolean).join(" ")} {...props} />
  );
}

export function TabsTrigger({ value, className, children }:{ value: string; className?: string; children?: React.ReactNode; }) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) return null;
  const isActive = ctx.value === value;
  const base = "px-3 py-1.5 text-sm rounded-md transition";
  const active = "bg-accent text-accent-foreground";
  const inactive = "bg-transparent text-foreground border border-muted";
  return (
    <button
      className={[base, isActive ? active : inactive, className].filter(Boolean).join(" ")}
      onClick={() => ctx.setValue(value)}
      data-state={isActive ? "active" : "inactive"}
      type="button"
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, className, children }:{ value: string; className?: string; children?: React.ReactNode; }) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) return null;
  if (ctx.value !== value) return null;
  return <div className={className}>{children}</div>;
}