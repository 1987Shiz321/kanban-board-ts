"use client";

import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { FaMobileRetro, FaFlagCheckered } from "react-icons/fa6";
import { IconType } from "react-icons/lib";
import ProjectCommandItems from "./project-command-items";
import { useState } from "react";

export type Project = {
    id: string;
    name: string;
    icon: IconType;
    createdAt: Date;
    tasks: string[];
};

export const projects: Project[] = [
    {
        id: "1",
        name: "Project 1",
        icon: FaMobileRetro,
        createdAt: new Date(),
        tasks: [],
    },
    {
        id: "2",
        name: "Project 2",
        icon: FaFlagCheckered,
        createdAt: new Date(),
        tasks: [],
    },
];

export default function ProjectSelectionDropdown() {
    // selected project state of type project
    const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
    console.log(setSelectedProject);

    return (
        <Popover>
            <PopoverTrigger asChild>
                {/**Trigger button */}
                <Button variant={"ghost"} className="w-full flex justify-between py-9 rounded-xl bg-gray-50">
                    {/**show the name of selected project state */}
                    <div className="flex items-start flex-col text-[16px] gap-1" >
                        <p className="text-[13px] text-state-500">プロジェクト</p>
                        <p className="font-bold">{selectedProject.name}</p>
                    </div>
                    <div className="size-10 bg-primary rounded-full flex items-center justify-center text-2xl text-white">
                        {/**render the icon of selected project state */}
                        <selectedProject.icon />
                    </div>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="p-2 rounded-xl">
                <ProjectCommandItems 
                    selectedProject={selectedProject}
                    setSelectedProject={setSelectedProject}
                />
            </PopoverContent>
        </Popover>
    );
}
