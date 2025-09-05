import { ChevronRight, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Task({tasks, onDeleteClick, onTaskClick}) {
    const navigate = useNavigate();

    function onSeeDetailsClick(task) {
        const query = new URLSearchParams();
        query.set("title", task.title);
        query.set("desc", task.desc)
        navigate(`/task?${query.toString()}`);
    }

    return (
        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
                {tasks.map((task) =>
                    <li key={task.id} className="flex gap-2" >
                        <button onClick={() => onTaskClick(task.id)} className={
                            `bg-slate-400 w-full text-left text-white p-2 rounded-md ${task.isCompleted && 'line-through'}` 
                        }>
                            {task.title}
                        </button>
                        <button onClick={
                            () => onSeeDetailsClick(task)
                        } className="bg-slate-400 p-2 rounded-md text-white">
                            <ChevronRight />    
                        </button>   
                        <button onClick={
                            () => {
                                onDeleteClick(task.id)
                            }
                        } className="bg-slate-400 p-2 rounded-md text-white">
                            <TrashIcon />
                        </button>  
                    </li>)}
        </ul>
    );
};

export default Task