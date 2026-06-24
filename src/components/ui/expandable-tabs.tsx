"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOnClickOutside } from "usehooks-ts";
import { cn } from "../../lib/utils";
import { LucideIcon } from "lucide-react";

interface Tab {
  type: "tab";
  title: string;
  icon: LucideIcon;
  id: string; // added to identify tab selection properly
  hideOnMobile?: boolean;
}

interface Separator {
  type: "separator";
  hideOnMobile?: boolean;
}

export type TabItem = Tab | Separator;

interface ExpandableTabsProps {
  tabs: TabItem[];
  className?: string;
  activeColor?: string;
  onChange?: (id: string | null) => void;
  defaultSelected?: string | null;
}

const buttonVariants = {
  initial: {
    gap: 0,
    paddingLeft: ".5rem",
    paddingRight: ".5rem",
  },
  animate: (isSelected: boolean) => ({
    gap: isSelected ? ".5rem" : 0,
    paddingLeft: isSelected ? "1rem" : ".5rem",
    paddingRight: isSelected ? "1rem" : ".5rem",
  }),
};

const spanVariants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: "auto", opacity: 1 },
  exit: { width: 0, opacity: 0 },
};

const transition = { delay: 0.1, type: "spring", bounce: 0, duration: 0.6 };

export function ExpandableTabs({
  tabs,
  className,
  activeColor = "text-primary",
  onChange,
  defaultSelected = null,
}: ExpandableTabsProps) {
  const [selected, setSelected] = React.useState<string | null>(defaultSelected);
  const outsideClickRef = React.useRef(null);

  // We probably don't want to unselect when clicking outside for a main navigation bar.
  // I will comment out useOnClickOutside since we want the active screen to stay selected.
  // useOnClickOutside(outsideClickRef, () => {
  //   setSelected(null);
  //   onChange?.(null);
  // });

  React.useEffect(() => {
    if (defaultSelected) {
      setSelected(defaultSelected);
    }
  }, [defaultSelected]);

  const handleSelect = (id: string) => {
    setSelected(id);
    onChange?.(id);
  };



  return (
    <div
      ref={outsideClickRef}
      className={cn(
        "flex flex-nowrap items-center gap-1 sm:gap-2 rounded-full border bg-primary p-1.5 sm:p-2 shadow-lg",
        className
      )}
    >
      {tabs.map((tab, index) => {
        if (tab.type === "separator") {
          return <div key={`separator-${index}`} className={cn("mx-1 h-[24px] w-[1px] bg-white/20", tab.hideOnMobile ? "hidden md:block" : "")} aria-hidden="true" />;
        }

        const Icon = tab.icon;
        const isSelected = selected === tab.id;
        
        return (
          <motion.button
            key={tab.title}
            variants={buttonVariants}
            initial={false}
            animate="animate"
            custom={isSelected}
            onClick={() => handleSelect(tab.id as string)}
            transition={transition}
            className={cn(
              "relative flex items-center justify-center rounded-full py-2.5 sm:py-3 text-sm font-semibold transition-colors duration-300",
              tab.hideOnMobile && "hidden md:flex",
              isSelected
                ? cn("bg-[#004532] text-white") // matched inner dark green from the screenshot
                : tab.id === 'logout'
                  ? "text-white/70 hover:bg-red-500 hover:text-white"
                  : "text-white/70 hover:bg-[#004532]/50 hover:text-white"
            )}
          >
            <Icon className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
            <AnimatePresence initial={false}>
              {isSelected && (
                <motion.span
                  variants={spanVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={transition}
                  className="overflow-hidden whitespace-nowrap hidden sm:inline-block"
                >
                  {tab.title}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
