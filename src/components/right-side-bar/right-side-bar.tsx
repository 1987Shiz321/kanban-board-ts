import { Card } from "../ui/card";
import CircularProgress from "./circular-progress";
import TasksStats from "./tasks-stats";
import ProjectSelectionDropdown from "../drop-downs/project-selection/project-selection";

export default function RightSideBar() {
    return (
        <Card className="shadow-none p-6 rounded-3xl max-h-[640px]">
            <div className="flex flex-col gap-0">
                <ProjectSelectionDropdown />
                <CircularProgress />
                <TasksStats />
            </div>
        </Card>
    );
}
