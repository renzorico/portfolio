"use client";

import { useEffect, useRef, useState } from "react";
import { PersonaProvider } from "@/app/components/PersonaProvider";
import { TourProvider, useTour } from "@/app/lib/tour-context";
import Navigation from "@/app/components/Navigation";
import EntranceHall from "@/app/components/sections/EntranceHall";
import FloorPlan from "@/app/components/sections/FloorPlan";
import ExhibitRooms from "@/app/components/sections/ExhibitRooms";
import CuratorsOffice from "@/app/components/sections/CuratorsOffice";
import GuidedTour from "@/app/components/GuidedTour";
import TransitionPassage from "@/app/components/sections/TransitionPassage";

function HomeShell() {
  const [activeStopId, setActiveStopId] = useState<string>("entrance");
  const { setCurrentStopById } = useTour();
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setCurrentStopById(activeStopId);
  }, [activeStopId, setCurrentStopById]);

  useEffect(() => {
    const stopIds = ["entrance", "floor-plan", "curators-office"];

    function getStopElements() {
      const fixedStops = stopIds
        .map((id) => {
          const element = document.getElementById(id);
          return element ? { id, element } : null;
        })
        .filter(Boolean) as { id: string; element: HTMLElement }[];

      const roomStops = Array.from(
        document.querySelectorAll<HTMLElement>("[data-room-id]")
      ).map((element) => ({
        id: element.dataset.roomId ?? "",
        element,
      }));

      return [...fixedStops, ...roomStops].filter((item) => item.id);
    }

    function updateActiveStop() {
      const viewportCenter = window.innerHeight * 0.42;
      const candidates = getStopElements()
        .map(({ id, element }) => {
          const rect = element.getBoundingClientRect();
          const visibleTop = Math.max(rect.top, 0);
          const visibleBottom = Math.min(rect.bottom, window.innerHeight);
          const visibleHeight = Math.max(visibleBottom - visibleTop, 0);
          const visibilityRatio = visibleHeight / Math.max(rect.height, 1);
          const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter);

          return { id, distance, visibilityRatio };
        })
        .filter((item) => item.visibilityRatio > 0.18)
        .sort((a, b) => {
          const scoreA = a.distance - a.visibilityRatio * 260;
          const scoreB = b.distance - b.visibilityRatio * 260;
          return scoreA - scoreB;
        });

      if (candidates[0]) {
        setActiveStopId((previous) =>
          previous === candidates[0].id ? previous : candidates[0].id
        );
      }
    }

    function scheduleUpdate() {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateActiveStop);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const activeRoomId =
    activeStopId === "entrance" ||
    activeStopId === "floor-plan" ||
    activeStopId === "curators-office"
      ? null
      : activeStopId;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#070707_0%,#090909_18%,#080808_100%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            activeStopId === "floor-plan"
              ? "radial-gradient(circle at 50% 12%, rgba(196,154,82,0.09), transparent 0 18%), linear-gradient(90deg, transparent 7%, rgba(240,235,224,0.035) 7.2%, transparent 7.4%, transparent 92.6%, rgba(240,235,224,0.035) 92.8%, transparent 93%)"
              : activeStopId === "curators-office"
                ? "radial-gradient(circle at 78% 12%, rgba(196,154,82,0.08), transparent 0 18%), linear-gradient(90deg, transparent 7%, rgba(240,235,224,0.03) 7.2%, transparent 7.4%, transparent 92.6%, rgba(240,235,224,0.03) 92.8%, transparent 93%)"
                : "radial-gradient(circle at 50% 10%, rgba(196,154,82,0.07), transparent 0 16%), linear-gradient(90deg, transparent 7%, rgba(240,235,224,0.03) 7.2%, transparent 7.4%, transparent 92.6%, rgba(240,235,224,0.03) 92.8%, transparent 93%)",
          transition: "background 320ms ease",
        }}
      />
      <Navigation />
      <EntranceHall
        isActive={activeStopId === "entrance"}
      />
      <TransitionPassage
        label="NORTH CORRIDOR"
        title="Orientation gallery"
        from="Entrance Hall"
        to="Floor Plan"
        note="A dim threshold that narrows the field of view before the map opens the collection back up."
        direction="The map is ahead. Orient before entering the rooms."
      />
      <FloorPlan
        activeRoomId={activeRoomId}
        isActive={activeStopId === "floor-plan"}
      />
      <TransitionPassage
        label="EAST PASSAGE"
        title="Proceed into the exhibition wings"
        from="Floor Plan"
        to="Exhibit Rooms"
        note="Directional signage and compressed lighting signal that browsing gives way to room-by-room viewing."
        direction="Room 01 is directly ahead. Each exhibit opens in sequence."
      />
      <ExhibitRooms activeRoomId={activeRoomId} />
      <TransitionPassage
        label="SOUTH CORRIDOR"
        title="Final wing"
        from="Exhibit Rooms"
        to="Curator's Office"
        note="The circulation slows here. This is where the collection resolves into contact, context, and next steps."
        direction="Follow through to the curator's office — the last stop."
      />
      <CuratorsOffice
        isActive={activeStopId === "curators-office"}
      />
      <GuidedTour />
    </main>
  );
}

export default function HomePage() {
  return (
    <PersonaProvider>
      <TourProvider>
        <HomeShell />
      </TourProvider>
    </PersonaProvider>
  );
}
