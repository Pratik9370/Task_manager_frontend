import React, { useContext } from "react";
import TaskCard from "./TaskCard";
import { TaskContext } from "../Contexts/TaskContext";
import EditTaskModal from "./EditTaskModal";

export default function TaskList({ tasks }) {
    const context = useContext(TaskContext)
      const {editingTask, setEditingTask} = context
    if (!tasks || tasks.length === 0) {
        return (
            <p className="text-center text-gray-500 mt-10">
                No tasks found. Add your tasks
            </p>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 mt-8">
            {editingTask ? (
                <EditTaskModal
                    task={editingTask}
                    close={() => setEditingTask(null)}
                />) : (
                <>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                        My Tasks
                    </h2>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {tasks.map((task) => (
                            <TaskCard key={task._id} task={task} />
                        ))}
                    </div>
                </>
            )}

        </div>
    );
}
