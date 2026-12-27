import type { Task } from "../types/task";

interface ApiTodo {
    userId: number,
    id:number,
    title:string,
    completed: boolean
}

export async function fetchTasks():Promise<Task[]> {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=30');

    if (!res.ok) {
        throw new Error('task data fetching is failed!')
    }

    const data:ApiTodo[] = await res.json();

    return data.map((todo)=> ({
        id:todo.id,
        title: todo.title,
        description: `Task assigned to user ${todo.userId}`,
        status: todo.completed ? 'completed' : 'pending',
        priority: todo.id % 3 === 0 ? 'high' : todo.id % 2 === 0 ? 'medium' : 'low',
        dueDate: '2026-12-30'
    }));
};
