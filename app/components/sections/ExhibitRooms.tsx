import { projects } from "@/app/data/portfolio-projects";
import ExhibitRoom from "./ExhibitRoom";

export default function ExhibitRooms() {
  return (
    <div>
      {projects.map((project, i) => (
        <ExhibitRoom key={project.id} project={project} index={i} />
      ))}
    </div>
  );
}
