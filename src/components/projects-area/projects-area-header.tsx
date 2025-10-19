import { Button } from "../ui/button";
import { MdOutlineSortByAlpha } from "react-icons/md";
import { SortingDropDown } from "@/components/drop-downs/sorting-drop-down";

export default function ProjectsAreaHeader() {
    return (
        <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
                <span className="text-2xl font-bold">プロジェクト一覧</span>
                {/** <AllProjectsDialog /> */}
            </div>
            {/** sorting label, icon, and drop down */}
            <div className="flex items-center gap-2">
                {/** sort label and icon */}
                <div className="flex items-center gap-1">
                    <MdOutlineSortByAlpha className="text-xl text-gray-500" />
                    <span className="text-gray-500 text-sm">ソート</span>
                </div>

                {/** sorting drop down */}
                <SortingDropDown />
                {/** button to add a new task */}
                <Button className="rounded-3xl px-4">タスクを追加</Button>
            </div>
        </div>
    );
}