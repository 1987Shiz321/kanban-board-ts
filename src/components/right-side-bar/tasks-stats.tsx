import { Separator } from "@radix-ui/react-separator";

type TaskCard = {
    label: string;
    value: number;
};

export default function TasksStats() {
    const statisticCards: TaskCard[] = [
        { label: "合計", value: 23 },
        { label: "進行中", value: 231 },
        { label: "待機中", value: 342 },
        { label: "完了済み", value: 212 },
    ];

    return (
        <div className="flex flex-col gap-2">
            {/**tasks label */}
            <span className="font-bold text-xl">タスク</span>
            {/**mapping the array */}
            <div className="grid grid-cols-2 gap-3 mt-3">
                {statisticCards.map((statCard, index) => (
                    <SingleCard key={index} statCard={statCard} />
                ))}
            </div>
        </div>
    );
}

//Component for each card
function SingleCard({ statCard }: { statCard: TaskCard }) {
    return (
        <div className="p-3 bg-gray-100 rounded-xl">
            {/**Label of the each stat card */}
            <span className="text-gray-600 text-[12px]">
                {statCard.label.toUpperCase()}
            </span>
            {/**vartical line and the number value */}
            <div className="flex gap-2 mt-1 items-center">
                <Separator className="w-1 h-4 bg-primary" orientation={"vertical"} />
                <span className="font-bold text-lg">{statCard.value}</span>
            </div>
        </div>
    );
}