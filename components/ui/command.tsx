"use client";

import { Command as CommandPrimitive } from "cmdk";
import { CheckIcon, SearchIcon } from "lucide-react";
import type * as React from "react";
import { useState } from "react";
import { focusDrawer } from "@/components/ui/credenza";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-4xl bg-input/50 p-1 text-popover-foreground",
        className
      )}
      data-slot="command"
      {...props}
    />
  );
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  commandClassName,
  showCloseButton = false,
  filter,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
  className?: string;
  commandClassName?: string;
  showCloseButton?: boolean;
  filter?: React.ComponentProps<typeof CommandPrimitive>["filter"];
}) {
  // Like Credenza: phones get a draggable bottom drawer instead of a centered
  // dialog. The choice is latched while the palette is open, so rotating a
  // phone does not remount it and lose the search query.
  const isMobile = useIsMobile();
  const isOpen = props.open ?? false;
  const [latch, setLatch] = useState({ mobile: isMobile, open: isOpen });
  const showDrawer = isOpen && latch.open ? latch.mobile : isMobile;
  if (latch.open !== isOpen || latch.mobile !== showDrawer) {
    setLatch({ mobile: showDrawer, open: isOpen });
  }

  if (showDrawer) {
    return (
      <Drawer
        defaultOpen={props.defaultOpen}
        modal={props.modal}
        onOpenChange={props.onOpenChange}
        open={props.open}
      >
        <DrawerContent
          // No handle above the search box: the box fills the card, flush
          // with its edges on all four sides.
          className={cn(
            "z-[240] p-(--drawer-gap) outline-none data-[vaul-drawer-direction=bottom]:pb-[calc(var(--drawer-gap)+var(--drawer-safe-bottom))]",
            className
          )}
          onOpenAutoFocus={focusDrawer}
          overlayClassName="z-[240]"
          showHandle={false}
        >
          <DrawerTitle className="sr-only">{title}</DrawerTitle>
          <DrawerDescription className="sr-only">
            {description}
          </DrawerDescription>
          {/* The card is capped at half the screen: the search box stays
              pinned and the results scroll, whatever wraps them inside.
              The results meet the search box on a straight line, so the
              card is the only rounded box. */}
          <Command
            className={cn(
              "min-h-0 flex-1 overflow-hidden *:data-[slot=command-input-wrapper]:shrink-0 [&_[cmdk-list-sizer]>[data-orientation]]:max-h-none [&_[cmdk-list-sizer]>[data-orientation]]:min-h-0 [&_[cmdk-list-sizer]>[data-orientation]]:flex-1 [&_[cmdk-list-sizer]>[data-orientation]]:overscroll-contain [&_[cmdk-list-sizer]]:flex [&_[cmdk-list-sizer]]:min-h-0 [&_[cmdk-list-sizer]]:flex-1 [&_[cmdk-list-sizer]]:flex-col [&_[data-slot=command-list]]:flex [&_[data-slot=command-list]]:max-h-none [&_[data-slot=command-list]]:min-h-0 [&_[data-slot=command-list]]:flex-1 [&_[data-slot=command-list]]:flex-col [&_[data-slot=command-list]]:border-b-0",
              commandClassName
            )}
            filter={filter}
          >
            {children}
          </Command>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn(
          "top-1/2 -translate-y-1/2 overflow-hidden rounded-4xl! p-0",
          className
        )}
        showCloseButton={showCloseButton}
      >
        {/* The dialog is the only rounded box: it clips the search box and
            the results, which stay square inside it. */}
        <Command
          className={cn("rounded-none", commandClassName)}
          filter={filter}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper">
      <InputGroup className="h-12 rounded-none bg-transparent">
        <CommandPrimitive.Input
          className={cn(
            "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          data-slot="command-input"
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-y-auto overflow-x-hidden overscroll-contain outline-none",
        className
      )}
      data-slot="command-list"
      {...props}
    />
  );
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={cn("py-6 text-center text-sm", className)}
      data-slot="command-empty"
      {...props}
    />
  );
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn(
        "overflow-hidden p-1.5 text-foreground **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground **:[[cmdk-group-heading]]:text-xs",
        className
      )}
      data-slot="command-group"
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      className={cn("my-1.5 h-px bg-border/50", className)}
      data-slot="command-separator"
      {...props}
    />
  );
}

function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        "group/command-item relative flex w-full cursor-default select-none items-center gap-2 rounded-md px-3 py-2 font-medium text-sm outline-hidden data-[disabled=true]:pointer-events-none data-selected:bg-muted data-selected:text-foreground data-[disabled=true]:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 data-selected:*:[svg]:text-foreground",
        className
      )}
      data-slot="command-item"
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  );
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "ml-auto text-muted-foreground text-xs tracking-widest group-data-selected/command-item:text-foreground",
        className
      )}
      data-slot="command-shortcut"
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
