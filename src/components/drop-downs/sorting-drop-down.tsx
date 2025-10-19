"use client";

import * as React from "react";

import { Button } from "../ui/button";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { IoMdArrowDown, IoMdArrowUp } from "react-icons/io";

const options = ["A-Z", "Z-A"];

export function SortingDropDown() {
    //selection option state
    const [selectedOption, setSelectedOption] = React.useState("A-Z");

    return (
        <DropdownMenu>
            {/**トリガーボタン */}
            <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                    <span className="font-medium text-sm">{selectedOption}</span>
                    {/** optional rendering of the icons based on the selected option state */}
                    {selectedOption == "A-Z" ? (
                        <IoMdArrowDown className="text-sm" />
                    ) : (
                        <IoMdArrowUp className="text-sm" />
                    )}
                </Button>
            </DropdownMenuTrigger>
            {/**drop down content options */}
            <DropdownMenuContent content="w-20">
                {options.map((option, index) => (
                    <DropdownMenuCheckboxItem 
                    key={index}
                    className="h-9"
                    //the click will be based on the condition of the selected options tate is equal to
                    //the option in the array
                    checked={selectedOption == option}
                    //when the user clicks on the option, update the selected option state with the item clicked 
                    onCheckedChange={() => setSelectedOption(option)}
                    >
                    {option}    
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
            {/** */}
        </DropdownMenu>
    );
}