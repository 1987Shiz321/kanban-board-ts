import { CommandItem } from "@/components/ui/command";
import { Project, projects } from "./project-selection";
import { IoMdCheckmark } from "react-icons/io";

export function SingleProjectCommandItem({
    project,
    isSelected,
    onSelectedItem,
}: {
    project: Project;
    isSelected: boolean;
    onSelectedItem: (project: Project) => void;
}) {
    // Destructure the project object
    const { name: projectName, tasks, icon: ProjectIcon } = project;

    return (
        <CommandItem
            value={projectName}
            onSelect={(value: string) => {
                const findProject = projects.find((proj) => proj.name == value);

                // if it is not undefined, use the onSelectedItem function to update the parent component
                // function which is onSelectedProject
                if (findProject) {
                    onSelectedItem(findProject);
                }
            }}
            className="cursor-pointer hover:bg-gray-100 rounded-lg p-2"
        >
            <div className="flex items-center justify-between w-full">
                {/**Container for project and name*/}
                <div className="flex items-center gap-3">
                    {/**Project icon */}
                    <div className="size-8 bg-primary flex items-center justify-center rounded-md text-white">
                        <ProjectIcon />
                    </div>
                    {/** Project name and tasks number */}
                    <div className="flex flex-col">
                        <span className="font-medium">{projectName}</span>
                        <span className="text-[12px] text-gray-500">
                            {tasks.length}件のタスク
                        </span>
                    </div>
                </div>
            </div>

            {/** Checkmark for selected project */}
            {isSelected && (
                <div className="text-primary">
                    <IoMdCheckmark size={12} />
                </div>
            )}
        </CommandItem>
    );
}