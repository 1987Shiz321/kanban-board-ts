import {
    Command,
    CommandEmpty,
    CommandInput,
    CommandList,
} from "@/components/ui/command";
import { Project, projects } from "./project-selection";
import { SingleProjectCommandItem } from "./singleProjectItem";
import { Dispatch, SetStateAction } from "react";

export default function ProjectCommandItems({
    selectedProject, 
    setSelectedProject,
}: {
    selectedProject: Project;
    setSelectedProject: Dispatch<SetStateAction<Project>>;
}) {
    function handleProjectSelect(project: Project) {
        setSelectedProject(project);
    }

    return (
        <Command>
            <CommandInput placeholder="プロジェクトの検索..." />
            <CommandList className="my-3">
                <CommandEmpty>該当するプロジェクトが見つかりません。</CommandEmpty>
            </CommandList>
            {/**map through each projects array and call it the singleProject command item and pass the props */}
            <div className="flex flex-col gap-3">
                {projects.map((project, index) => (
                    <SingleProjectCommandItem 
                        project={project}
                        key={index}
                        //callback function
                        onSelectedItem={handleProjectSelect}
                        //the isSelected based on the condition of selected project name is equal of the project name in the array.
                        isSelected={selectedProject.name == project.name}
                    />
                ))}
            </div>
        </Command>
    )
}