import * as React from "react";
import { cn } from "@/lib/utils";

export type TabKey = string;

interface TabsProps {
  tabs: { key: TabKey; label: string }[];
  value: TabKey;
  onChange: (key: TabKey) => void;
  className?: string;
}

export const Tabs = ({ tabs, value, onChange, className }: TabsProps) => (
  <div className={cn("flex flex-col space-y-2", className)}>
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            "px-4 py-2 rounded-md text-sm font-medium transition",
            value === tab.key
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  </div>
);
