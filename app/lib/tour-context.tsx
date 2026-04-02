"use client";

import { createContext, useContext, useState } from "react";
import { projects } from "@/app/data/portfolio-projects";

interface TourContextValue {
  tourActive: boolean;
  currentRoom: number;
  startTour: () => void;
  stopTour: () => void;
  nextRoom: () => void;
  prevRoom: () => void;
}

const TourContext = createContext<TourContextValue | null>(null);

function scrollToRoom(index: number) {
  const el = document.getElementById(`room-0${index + 1}`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function TourProvider({ children }: { children: React.ReactNode }) {
  const [tourActive, setTourActive] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(0);

  function startTour() {
    setCurrentRoom(0);
    setTourActive(true);
    scrollToRoom(0);
  }

  function stopTour() {
    setTourActive(false);
  }

  function nextRoom() {
    const next = Math.min(currentRoom + 1, projects.length - 1);
    setCurrentRoom(next);
    scrollToRoom(next);
  }

  function prevRoom() {
    const prev = Math.max(currentRoom - 1, 0);
    setCurrentRoom(prev);
    scrollToRoom(prev);
  }

  return (
    <TourContext.Provider
      value={{ tourActive, currentRoom, startTour, stopTour, nextRoom, prevRoom }}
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
