import { useQuery } from "@tanstack/react-query"
import taskService from "../services/taskService";
import { TASKS_KEY } from "./queryKeys";


export const useTasks = () => {
    return useQuery({
        queryKey: [TASKS_KEY],
        queryFn: async () => taskService.getAllTasks(),
    });
}