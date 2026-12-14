"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Minus,
  Pause,
  Play,
  Plus,
  Settings2,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import ElasticSlider from "@/components/ElasticSlider";
import { Button } from "@/components/ui/button";
import { focusDrawer } from "@/components/ui/credenza";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  DropDrawer,
  DropDrawerContent,
  DropDrawerRadioGroup,
  DropDrawerRadioItem,
  DropDrawerTrigger,
} from "@/components/ui/dropdrawer";
import { Frame } from "@/components/ui/frame";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

/** An element whose content can scroll on the vertical axis. */
const SCROLLABLE_OVERFLOW = /auto|scroll/;

interface TextToSpeechControlsProps {
  text: string;
  speak: () => void;
  cancel: () => void;
  pause: () => void;
  resume: () => void;
  seek: (percent: number) => void;
  speaking: boolean;
  paused: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  setSelectedVoice: (voice: SpeechSynthesisVoice) => void;
  rate: number;
  setRate: (rate: number) => void;
  volume: number;
  setVolume: (volume: number) => void;
  isSupported: boolean;
  progress: number;
  elapsedSeconds: number;
  totalSeconds: number;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function TextToSpeechControls({
  speak,
  cancel,
  pause,
  resume,
  seek,
  speaking,
  paused,
  voices,
  selectedVoice,
  setSelectedVoice,
  rate,
  setRate,
  volume,
  setVolume,
  progress,
  totalSeconds,
}: TextToSpeechControlsProps) {
  const [showSettings, setShowSettings] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [isPlayerVisible, setIsPlayerVisible] = React.useState(true);
  const [showFloatingPanel, setShowFloatingPanel] = React.useState(false);
  const controlsRef = React.useRef<HTMLDivElement | null>(null);
  const holdTimerRef = React.useRef<number | null>(null);
  const heldRef = React.useRef(false);

  const handlePlayPause = () => {
    if (speaking && !paused) pause();
    else if (paused) resume();
    else speak();
  };

  const englishVoices = voices.filter((v) => v.lang.startsWith("en"));
  const displayVoices = englishVoices.length > 0 ? englishVoices : voices;

  const isActive = speaking || progress > 0;
  const shouldShowFloatingTrigger = isMobile && !isPlayerVisible;

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
      if (!event.matches) setShowFloatingPanel(false);
    };
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  React.useEffect(() => {
    if (!controlsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsPlayerVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(controlsRef.current);
    return () => observer.disconnect();
  }, []);

  const openFloatingPanel = React.useCallback(
    () => setShowFloatingPanel(true),
    []
  );
  const closeFloatingPanel = React.useCallback(() => {
    setShowFloatingPanel(false);
    setShowSettings(false);
  }, []);

  const beginHoldToOpen = React.useCallback(() => {
    if (holdTimerRef.current !== null)
      window.clearTimeout(holdTimerRef.current);
    heldRef.current = false;
    holdTimerRef.current = window.setTimeout(() => {
      heldRef.current = true;
      openFloatingPanel();
    }, 450);
  }, [openFloatingPanel]);

  const cancelHoldToOpen = React.useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => () => cancelHoldToOpen(), [cancelHoldToOpen]);

  return (
    <>
      <div ref={controlsRef}>
        <Frame className="sticky top-26 z-10 mt-6 mb-6 bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/60">
          {/* ── Controls row ── */}
          <div className="flex items-center gap-2 px-2 py-1.5">
            <div className="flex items-center gap-1 self-center">
              <Button
                className="size-9 rounded-full"
                onClick={handlePlayPause}
                size="icon"
                variant="default"
              >
                {speaking && !paused ? (
                  <Pause className="size-4" />
                ) : (
                  <Play className="size-4" />
                )}
              </Button>
              <Button
                className="size-8"
                disabled={!isActive}
                onClick={cancel}
                size="icon"
                variant="ghost"
              >
                <Square className="size-3.5" />
              </Button>
            </div>

            {/* Seek slider */}
            <div className="min-w-0 flex-1 self-center">
              <ElasticSlider
                defaultValue={progress}
                isStepped={false}
                leftIcon={null}
                maxValue={100}
                onChange={(v) => seek(v)}
                onCommit={(v) => seek(v)}
                renderValue={(v) => (
                  <span>
                    {formatTime((v / 100) * totalSeconds)} /{" "}
                    {formatTime(totalSeconds)}
                  </span>
                )}
                rightIcon={null}
                startingValue={0}
                stepSize={0.1}
              />
            </div>

            <Button
              className={`size-8 transition-colors ${showSettings ? "bg-accent text-accent-foreground" : ""}`}
              onClick={() => setShowSettings((s) => !s)}
              size="icon"
              variant="ghost"
            >
              <Settings2 className="size-4" />
            </Button>
          </div>

          <AnimatePresence mode="wait">
            {showSettings && (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3 px-2 pb-2"
                exit={{ opacity: 0, y: -8 }}
                initial={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                <VoiceSelect
                  onSelect={setSelectedVoice}
                  selectedVoice={selectedVoice}
                  voices={displayVoices}
                />

                <div className="grid grid-cols-2 gap-2">
                  <ElasticSlider
                    defaultValue={volume * 100}
                    isStepped={false}
                    leftIcon={
                      <VolumeX className="size-3.5 text-muted-foreground" />
                    }
                    maxValue={100}
                    onCommit={(v) => setVolume(v / 100)}
                    renderValue={(v) => <span>{Math.round(v)}%</span>}
                    rightIcon={
                      <Volume2 className="size-3.5 text-muted-foreground" />
                    }
                    startingValue={0}
                    stepSize={1}
                  />
                  <ElasticSlider
                    defaultValue={rate}
                    isStepped={true}
                    leftIcon={
                      <Minus className="size-3.5 text-muted-foreground" />
                    }
                    maxValue={2}
                    onCommit={(v) => setRate(v)}
                    renderValue={(v) => <span>{v.toFixed(1)}×</span>}
                    rightIcon={
                      <Plus className="size-3.5 text-muted-foreground" />
                    }
                    startingValue={0.5}
                    stepSize={0.1}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Frame>
      </div>

      {/* Phones: a play button floats once the player scrolls away; holding it
          opens the full controls as a bottom drawer. */}
      {shouldShowFloatingTrigger && !showFloatingPanel && (
        <div className="fixed bottom-20 left-4 z-40 md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <Button
                aria-label={speaking && !paused ? "Pause" : "Play"}
                className="size-12 rounded-full shadow-lg"
                onClick={() => {
                  // A hold that opened the drawer is not also a tap
                  if (heldRef.current) {
                    heldRef.current = false;
                    return;
                  }
                  handlePlayPause();
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  openFloatingPanel();
                }}
                onPointerCancel={cancelHoldToOpen}
                onPointerDown={beginHoldToOpen}
                onPointerLeave={cancelHoldToOpen}
                onPointerUp={cancelHoldToOpen}
                size="icon"
              >
                {speaking && !paused ? (
                  <Pause className="size-5" />
                ) : (
                  <Play className="size-5" />
                )}
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      <Drawer
        onOpenChange={(open) => {
          if (open) openFloatingPanel();
          else closeFloatingPanel();
        }}
        open={isMobile && showFloatingPanel}
      >
        <DrawerContent
          className="z-[240] outline-none"
          onOpenAutoFocus={focusDrawer}
          overlayClassName="z-[240]"
        >
          <DrawerHeader className="pb-2">
            <DrawerTitle>Speech controls</DrawerTitle>
            <DrawerDescription className="sr-only">
              Play, pause, voice, volume and speed for reading this post aloud.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="scroll-fade-effect-y space-y-4 px-4 pb-4">
            <div className="flex items-center gap-2">
              <Button
                aria-label={speaking && !paused ? "Pause" : "Play"}
                className="size-10 rounded-full"
                onClick={handlePlayPause}
                size="icon"
              >
                {speaking && !paused ? (
                  <Pause className="size-4" />
                ) : (
                  <Play className="size-4" />
                )}
              </Button>
              <Button
                aria-label="Stop"
                className="size-9"
                disabled={!isActive}
                onClick={cancel}
                size="icon"
                variant="ghost"
              >
                <Square className="size-3.5" />
              </Button>
              <div className="min-w-0 flex-1" data-vaul-no-drag="">
                <ElasticSlider
                  defaultValue={progress}
                  isStepped={false}
                  leftIcon={null}
                  maxValue={100}
                  onChange={(v) => seek(v)}
                  onCommit={(v) => seek(v)}
                  renderValue={(v) => (
                    <span>
                      {formatTime((v / 100) * totalSeconds)} /{" "}
                      {formatTime(totalSeconds)}
                    </span>
                  )}
                  rightIcon={null}
                  startingValue={0}
                  stepSize={0.1}
                />
              </div>
            </div>

            <VoiceSelect
              nested
              onSelect={setSelectedVoice}
              selectedVoice={selectedVoice}
              voices={displayVoices}
            />

            <div className="grid grid-cols-2 gap-2" data-vaul-no-drag="">
              <ElasticSlider
                defaultValue={volume * 100}
                isStepped={false}
                leftIcon={
                  <VolumeX className="size-3.5 text-muted-foreground" />
                }
                maxValue={100}
                onCommit={(v) => setVolume(v / 100)}
                renderValue={(v) => <span>{Math.round(v)}%</span>}
                rightIcon={
                  <Volume2 className="size-3.5 text-muted-foreground" />
                }
                startingValue={0}
                stepSize={1}
              />
              <ElasticSlider
                defaultValue={rate}
                isStepped={true}
                leftIcon={<Minus className="size-3.5 text-muted-foreground" />}
                maxValue={2}
                onCommit={(v) => setRate(v)}
                renderValue={(v) => <span>{v.toFixed(1)}×</span>}
                rightIcon={<Plus className="size-3.5 text-muted-foreground" />}
                startingValue={0.5}
                stepSize={0.1}
              />
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}

/**
 * Voice picker in the site's menu style: a dropdown on desktop and iPad, a
 * bottom drawer on phones (half the screen at most, list scrolls inside). The
 * chosen voice is marked and scrolled into view when the list opens.
 */
function VoiceSelect({
  voices,
  selectedVoice,
  onSelect,
  nested,
}: {
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  onSelect: (voice: SpeechSynthesisVoice) => void;
  /** Opened from inside the speech controls drawer. */
  nested?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const isMobile = useIsMobile();
  const pick = (name: string) => {
    const voice = voices.find((v) => v.name === name);
    if (voice) onSelect(voice);
  };

  React.useEffect(() => {
    if (!open) {
      return;
    }
    // Once the menu or drawer has mounted (and taken focus), centre the chosen
    // voice in the list, clear of the faded edges. Only the list scrolls,
    // never the page. On desktop it also takes focus, so the arrow keys
    // start there.
    const timer = window.setTimeout(() => {
      const chosen = document.querySelector<HTMLElement>(
        '[data-voice-option][data-state="checked"]'
      );
      if (!chosen) {
        return;
      }
      let list = chosen.parentElement;
      const scrolls = (el: HTMLElement) =>
        el.scrollHeight > el.clientHeight &&
        SCROLLABLE_OVERFLOW.test(getComputedStyle(el).overflowY);
      while (list && list !== document.body && !scrolls(list)) {
        list = list.parentElement;
      }
      if (list && list !== document.body) {
        const top =
          chosen.getBoundingClientRect().top -
          list.getBoundingClientRect().top +
          list.scrollTop;
        list.scrollTop = top - (list.clientHeight - chosen.offsetHeight) / 2;
      }
      if (!isMobile) {
        chosen.focus({ preventScroll: true });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [open, isMobile]);

  // No voices installed: nothing to pick, so no picker
  if (voices.length === 0) {
    return null;
  }

  return (
    <DropDrawer nested={nested} onOpenChange={setOpen} open={open}>
      <DropDrawerTrigger asChild>
        {/* A plain row of the panel, not a second box in it */}
        <button
          aria-label={
            selectedVoice
              ? `Voice: ${selectedVoice.name} (${selectedVoice.lang})`
              : "Voice"
          }
          className="flex h-9 w-full items-center justify-between gap-1.5 whitespace-nowrap py-2 text-left font-medium text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30 [&[data-state=open]>svg]:rotate-180"
          data-slot="voice-trigger"
          type="button"
        >
          <span
            className={cn(
              "truncate",
              !selectedVoice && "text-muted-foreground"
            )}
          >
            {selectedVoice
              ? `${selectedVoice.name} (${selectedVoice.lang})`
              : "Select voice"}
          </span>
          <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-150" />
        </button>
      </DropDrawerTrigger>
      <DropDrawerContent align="start" title="Voice">
        {/* Desktop: the list scrolls inside the menu and fades at its edges
            (on the list, so the menu keeps its outline and shadow). Phones:
            the drawer body already scrolls and fades. */}
        <DropDrawerRadioGroup
          className="md:scroll-fade-effect-y md:max-h-72 md:overflow-y-auto md:overscroll-contain"
          onValueChange={pick}
          value={selectedVoice?.name ?? ""}
        >
          {voices.map((voice) => (
            <DropDrawerRadioItem
              data-voice-option=""
              key={voice.name}
              value={voice.name}
            >
              <span className="min-w-0 flex-1 truncate">
                {voice.name} ({voice.lang})
              </span>
            </DropDrawerRadioItem>
          ))}
        </DropDrawerRadioGroup>
      </DropDrawerContent>
    </DropDrawer>
  );
}
