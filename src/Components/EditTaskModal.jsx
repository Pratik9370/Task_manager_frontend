import { useState, useContext } from "react";
import { TaskContext } from "../Contexts/TaskContext";
import { Pencil } from "lucide-react";

export default function EditTaskModal({ task, close }) {
    const { updateTask } = useContext(TaskContext);

    const [formData, setFormData] = useState({
        title: task.title,
        description: task.description,
        category: task.category,
        status: task.status,
        deadline: task.deadline.split("T")[0],
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateTask(task._id, formData);
        close();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
            >
                <h2 className="text-xl font-semibold mb-5 text-gray-800 flex">
                    <Pencil/> Edit Task
                </h2>

                <div className="mb-3">
                    <label className="text-sm text-gray-600">Title</label>
                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Task title"
                    />
                </div>

                <div className="mb-3">
                    <label className="text-sm text-gray-600">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Task description"
                    />
                </div>

                <div className="mb-3">
                    <label className="text-sm text-gray-600">Category</label>
                    <input
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Work / Study / Personal"
                    />
                </div>

                <div className="mb-3">
                    <label className="text-sm text-gray-600">Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full mt-1 px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="To do">To do</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>
                </div>

                <div className="mb-4">
                    <label className="text-sm text-gray-600">Deadline</label>
                    <input
                        type="date"
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleChange}
                        className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={close}
                        className="px-4 py-2 rounded-lg border hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                    >
                        Update
                    </button>
                </div>
            </form>
        </div>
    );
}
