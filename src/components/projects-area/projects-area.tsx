import { Card } from "@/components/ui/card";
import ProjectsAreaHeader from "./projects-area-header";
//import ProjectsAreaBoards from "./projects-area-boards";

export default function ProjectsArea() {
    return (
        <Card className="shadow-none p-7 rounded-3xl px-7 flex flex-col gap-8">
            <ProjectsAreaHeader />
            {/** <ProjectsAreaBoards /> */}
        </Card>
    )
}