import SingleBoard, { Board } from "./single-board";

export default function ProjectsAreaTasksBoard() {
    const boards: Board[] = [
        { name: "開始前", createdAt: new Date(), tasks: [] },
        { name: "進行中", createdAt: new Date(), tasks: [] },
        { name: "完了済み", createdAt: new Date(), tasks: [] },                
    ];
    return (
        <div className="h-full rouded-2xl flex items-center mt-4 gap-3">
            {boards.map((board, index) =>(
                <SingleBoard key={index} board={board} />
            ))}
        </div>
    );
}