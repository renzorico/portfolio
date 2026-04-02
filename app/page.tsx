"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    setCurrentStopById(activeStopId);
  }, [activeStopId, setCurrentStopById]);

  const activeRoomId =
    activeStopId === "entrance" ||
    activeStopId === "floor-plan" ||
    activeStopId === "curators-office"
      ? null
      : activeStopId;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#070707_0%,#090909_18%,#080808_100%)]">
      <Navigation />
      <EntranceHall
        isActive={activeStopId === "entrance"}
        onActive={() => setActiveStopId("entrance")}
      />
      <TransitionPassage
        label="NORTH CORRIDOR"
        title="Orientation gallery"
        from="Entrance Hall"
        to="Floor Plan"
        note="A dim threshold that narrows the field of view before the map opens the collection back up."
      />
      <FloorPlan
        activeRoomId={activeRoomId}
        isActive={activeStopId === "floor-plan"}
        onActive={() => setActiveStopId("floor-plan")}
      />
      <TransitionPassage
        label="EAST PASSAGE"
        title="Proceed into the exhibition wings"
        from="Floor Plan"
        to="Exhibit Rooms"
        note="Directional signage and compressed lighting signal that browsing gives way to room-by-room viewing."
      />
      <ExhibitRooms activeRoomId={activeRoomId} onActiveRoomChange={setActiveStopId} />
      <TransitionPassage
        label="SOUTH CORRIDOR"
        title="Final wing"
        from="Exhibit Rooms"
        to="Curator's Office"
        note="The circulation slows here. This is where the collection resolves into contact, context, and next steps."
      />
      <CuratorsOffice
        isActive={activeStopId === "curators-office"}
        onActive={() => setActiveStopId("curators-office")}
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
