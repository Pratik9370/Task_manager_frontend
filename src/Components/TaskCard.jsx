import React, { useContext } from "react";
import { Pencil, Trash2, Calendar } from "lucide-react";
import { TaskContext } from "../Contexts/TaskContext";

export default function TaskCard({ task }) {
    const { _id, title, description, category, deadline, status } = task;

    const formattedDate = new Date(deadline).toLocaleDateString("en-IN");

    const context = useContext(TaskContext)
    const { setEditingTask, deleteTask } = context

    return (
        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition relative">

            <div className="absolute top-3 right-3 flex gap-2">
                <button
                    onClick={() => setEditingTask(task)}
                    className="text-blue-600 hover:text-blue-800"
                >
                    <Pencil />
                </button>

                <button
                    onClick={() => deleteTask(_id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete Task"
                >
                    <Trash2 />
                </button>

            </div>

            <h3 className="text-lg font-semibold text-gray-800">
                {title}
            </h3>

            <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {description}
            </p>

            <div className="flex justify-between items-center mt-4">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                    {category}
                </span>

                <span className="text-xs font-medium px-3 py-1 rounded-full bg-red-100 text-blue-700">
                    {status}
                </span>

                <span className="text-xs text-gray-500 flex items-center">
                    <Calendar className="w-4 mr-1"/> {formattedDate}
                </span>
            </div>
        </div>
    );
}
