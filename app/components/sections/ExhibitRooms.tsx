import { projects } from "@/app/data/portfolio-projects";
import ExhibitRoom from "./ExhibitRoom";
import MasterpieceRoom from "./MasterpieceRoom";

interface ExhibitRoomsProps {
  activeRoomId?: string | null;
  onActiveRoomChange?: (projectId: string) => void;
}

export default function ExhibitRooms({
  activeRoomId = null,
  onActiveRoomChange,
}: ExhibitRoomsProps) {
  return (
    <div>
      {projects.map((project, i) => (
        project.id === "ds-radar" ? (
          <MasterpieceRoom
            key={project.id}
            project={project}
            index={i}
            isActive={activeRoomId === project.id}
            onActive={onActiveRoomChange}
          />
        ) : (
          <ExhibitRoom
            key={project.id}
            project={project}
            index={i}
            isActive={activeRoomId === project.id}
            onActive={onActiveRoomChange}
          />
        )
      ))}
    </div>
  );
}
