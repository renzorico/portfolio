"use client";

import { useState } from "react";
import { PersonaProvider } from "@/app/components/PersonaProvider";
import { TourProvider } from "@/app/lib/tour-context";
import Navigation from "@/app/components/Navigation";
import EntranceHall from "@/app/components/sections/EntranceHall";
import FloorPlan from "@/app/components/sections/FloorPlan";
import ExhibitRooms from "@/app/components/sections/ExhibitRooms";
import CuratorsOffice from "@/app/components/sections/CuratorsOffice";
import GuidedTour from "@/app/components/GuidedTour";

export default function HomePage() {
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);

  return (
    <PersonaProvider>
      <TourProvider>
        <main className="min-h-screen bg-[#080808]">
          <Navigation />
          <EntranceHall />
          <FloorPlan activeRoomId={activeRoomId} />
          <ExhibitRooms activeRoomId={activeRoomId} onActiveRoomChange={setActiveRoomId} />
          <CuratorsOffice />
          <GuidedTour />
        </main>
      </TourProvider>
    </PersonaProvider>
  );
}
