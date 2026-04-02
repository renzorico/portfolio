"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { projects } from "@/app/data/portfolio-projects";

const WALK_STOPS = [
  { id: "entrance", label: "Entrance Hall", roomLabel: "Arrival" },
  { id: "floor-plan", label: "Floor Plan", roomLabel: "Orientation" },
  ...projects.map((project) => ({
    id: project.id,
    label: project.title,
    roomLabel: `Room ${project.index}`,
  })),
  { id: "curators-office", label: "Curator's Office", roomLabel: "Final Wing" },
] as const;

interface TourContextValue {
  tourActive: boolean;
  walkMode: boolean;
  currentStop: number;
  stops: readonly { id: string; label: string; roomLabel: string }[];
  startTour: () => void;
  stopTour: () => void;
  toggleWalkMode: () => void;
  startWalkAt: (id: string) => void;
  nextStop: () => void;
  prevStop: () => void;
  setCurrentStopById: (id: string) => void;
}

const TourContext = createContext<TourContextValue | null>(null);

function scrollToStop(stopId: string) {
  let targetId = stopId;

  const roomIndex = projects.findIndex((project) => project.id === stopId);
  if (roomIndex >= 0) {
    targetId = `room-0${roomIndex + 1}`;
  }

  const el = document.getElementById(targetId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function TourProvider({ children }: { children: React.ReactNode }) {
  const stops = useMemo(() => WALK_STOPS, []);
  const [tourActive, setTourActive] = useState(false);
  const [walkMode, setWalkMode] = useState(false);
  const [currentStop, setCurrentStop] = useState(0);

  function startTour() {
    setCurrentStop(0);
    setTourActive(true);
    setWalkMode(true);
    scrollToStop(stops[0].id);
  }

  function stopTour() {
    setTourActive(false);
    setWalkMode(false);
  }

  function toggleWalkMode() {
    setWalkMode((active) => !active);
  }

  function startWalkAt(id: string) {
    const index = stops.findIndex((stop) => stop.id === id);
    if (index < 0) return;
    setCurrentStop(index);
    setWalkMode(true);
    setTourActive(false);
    scrollToStop(stops[index].id);
  }

  function nextStop() {
    const next = Math.min(currentStop + 1, stops.length - 1);
    setCurrentStop(next);
    scrollToStop(stops[next].id);
  }

  function prevStop() {
    const prev = Math.max(currentStop - 1, 0);
    setCurrentStop(prev);
    scrollToStop(stops[prev].id);
  }

  function setCurrentStopById(id: string) {
    const index = stops.findIndex((stop) => stop.id === id);
    if (index >= 0) setCurrentStop(index);
  }

  useEffect(() => {
    if (!walkMode) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.target instanceof HTMLElement &&
        (event.target.tagName === "INPUT" ||
          event.target.tagName === "TEXTAREA" ||
          event.target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const next = Math.min(currentStop + 1, stops.length - 1);
        setCurrentStop(next);
        scrollToStop(stops[next].id);
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prev = Math.max(currentStop - 1, 0);
        setCurrentStop(prev);
        scrollToStop(stops[prev].id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStop, stops, walkMode]);

  return (
    <TourContext.Provider
      value={{
        tourActive,
        walkMode,
        currentStop,
        stops,
        startTour,
        stopTour,
        toggleWalkMode,
        startWalkAt,
        nextStop,
        prevStop,
        setCurrentStopById,
      }}
    >
      {children}
    </TourContext.Provider>
  );
}

export function useTour() {
  const ctx = useContext(TourContext);
  if (!ctx) throw new Error("useTour must be used within TourProvider");
  return ctx;
}
