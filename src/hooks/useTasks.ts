import { useEffect, useState } from "react";
import type {Task}  from "../types/task";
import { fetchTasks } from "../services/taskServices";

export function useTasks () {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null> (null);

    useEffect (()=> {
        async function loadTask() {
            try {
                setLoading(true);
                setError(null)

                const data = await fetchTasks();
                // console.log(data);
                
                
                setTasks(data);
            } catch (error) {
                setError (
                    error instanceof Error ? error.message : 'something is wrong!'
                )
            }
            finally{setLoading(false)}
        };

        loadTask();
    }, []);

    return {
        tasks,
        setTasks,
        error,
        loading
    }
};