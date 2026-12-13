"use client";

// DropDrawer (github.com/jiaweing/DropDrawer): a dropdown menu on desktop and
// iPad, a bottom drawer on phones, with one API. Like Credenza, the choice is
// latched while the menu is open, so rotating a phone never remounts it.

import type * as React from "react";
import { createContext, useContext, useState } from "react";
import { focusDrawer } from "@/components/ui/credenza";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerNestedRoot,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const DropDrawerMobileContext = createContext(false);
const useDropDrawerMobile = () => useContext(DropDrawerMobileContext);

interface DropDrawerProps {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Opened from inside another drawer: stacks on top of it on phones. */
  nested?: boolean;
}

function DropDrawer({
  children,
  open,
  defaultOpen,
  onOpenChange,
  nested,
}: DropDrawerProps) {
  const isMobile = useIsMobile();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(
    defaultOpen ?? false
  );
  const isOpen = open ?? uncontrolledOpen;
  const [latch, setLatch] = useState({ mobile: isMobile, open: isOpen });
  const mobile = isOpen && latch.open ? latch.mobile : isMobile;
  if (latch.open !== isOpen || latch.mobile !== mobile) {
    setLatch({ mobile, open: isOpen });
  }
  const handleOpenChange = (next: boolean) => {
    if (open === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  let root: React.ReactNode;
  if (!mobile) {
    root = (
      <DropdownMenu onOpenChange={handleOpenChange} open={isOpen}>
        {children}
      </DropdownMenu>
    );
  } else if (nested) {
    root = (
      <DrawerNestedRoot onOpenChange={handleOpenChange} open={isOpen}>
        {children}
      </DrawerNestedRoot>
    );
  } else {
    root = (
      <Drawer onOpenChange={handleOpenChange} open={isOpen}>
        {children}
      </Drawer>
    );
  }

  return (
    <DropDrawerMobileContext.Provider value={mobile}>
      {root}
    </DropDrawerMobileContext.Provider>
  );
}

function DropDrawerTrigger(
  props: React.ComponentProps<typeof DropdownMenuTrigger>
) {
  const mobile = useDropDrawerMobile();
  return mobile ? (
    <DrawerTrigger data-slot="drop-drawer-trigger" {...props} />
  ) : (
    <DropdownMenuTrigger data-slot="drop-drawer-trigger" {...props} />
  );
}

function DropDrawerContent({
  className,
  children,
  title,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent> & {
  /** Heading of the phone drawer. Without it the heading is for screen readers only. */
  title?: string;
}) {
  const mobile = useDropDrawerMobile();

  if (!mobile) {
    return (
      <DropdownMenuContent
        className={className}
        data-slot="drop-drawer-content"
        {...props}
      >
        {children}
      </DropdownMenuContent>
    );
  }

  return (
    // Above the site's fixed header, like Credenza; half the screen at most,
    // with the list scrolling inside (shared DrawerContent rule)
    <DrawerContent
      aria-describedby={undefined}
      className="z-[240] outline-none"
      data-slot="drop-drawer-content"
      onOpenAutoFocus={focusDrawer}
      overlayClassName="z-[240]"
    >
      <DrawerHeader className={title ? "pb-2" : "sr-only"}>
        <DrawerTitle>{title ?? "Menu"}</DrawerTitle>
      </DrawerHeader>
      <DrawerBody className="scroll-fade-effect-y px-2 pb-2">
        <div className="flex flex-col" role="menu">
          {children}
        </div>
      </DrawerBody>
    </DrawerContent>
  );
}

function DropDrawerItem({
  className,
  children,
  onClick,
  onSelect,
  disabled,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
  const mobile = useDropDrawerMobile();

  if (!mobile) {
    return (
      <DropdownMenuItem
        className={className}
        data-slot="drop-drawer-item"
        disabled={disabled}
        inset={inset}
        onClick={onClick}
        onSelect={onSelect}
        variant={variant}
        {...props}
      >
        {children}
      </DropdownMenuItem>
    );
  }

  return (
    <DrawerClose asChild>
      <button
        className={cn(
          "flex min-h-12 w-full items-center gap-2.5 rounded-2xl px-4 py-3 text-left font-medium text-sm outline-hidden transition-colors focus-visible:bg-accent active:bg-accent disabled:pointer-events-none disabled:opacity-50 data-inset:pl-11 data-[variant=destructive]:text-destructive [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
          className
        )}
        data-inset={inset ? "" : undefined}
        data-slot="drop-drawer-item"
        data-variant={variant}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event as unknown as React.MouseEvent<HTMLDivElement>);
          onSelect?.(event.nativeEvent);
        }}
        role="menuitem"
        type="button"
      >
        {children}
      </button>
    </DrawerClose>
  );
}

function DropDrawerLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuLabel>) {
  const mobile = useDropDrawerMobile();
  return mobile ? (
    <div
      className={cn(
        "px-4 pt-3 pb-1 font-medium text-muted-foreground text-xs",
        inset && "pl-11",
        className
      )}
      data-slot="drop-drawer-label"
      {...props}
    />
  ) : (
    <DropdownMenuLabel
      className={className}
      data-slot="drop-drawer-label"
      inset={inset}
      {...props}
    />
  );
}

function DropDrawerSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSeparator>) {
  const mobile = useDropDrawerMobile();
  return mobile ? (
    <div
      aria-hidden
      className={cn("mx-4 my-1 h-px shrink-0 bg-border", className)}
      data-slot="drop-drawer-separator"
    />
  ) : (
    <DropdownMenuSeparator
      className={className}
      data-slot="drop-drawer-separator"
      {...props}
    />
  );
}

function DropDrawerGroup({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuGroup>) {
  const mobile = useDropDrawerMobile();
  return mobile ? (
    <div
      className={cn("flex flex-col", className)}
      data-slot="drop-drawer-group"
      role="group"
      {...props}
    />
  ) : (
    <DropdownMenuGroup
      className={className}
      data-slot="drop-drawer-group"
      {...props}
    />
  );
}

export {
  DropDrawer,
  DropDrawerContent,
  DropDrawerGroup,
  DropDrawerItem,
  DropDrawerLabel,
  DropDrawerSeparator,
  DropDrawerTrigger,
};
