import { useContext, useState } from "react";
import { TaskContext } from "../Contexts/TaskContext";

export default function AddTask() {

  const context = useContext(TaskContext)
  const { createTask } = context

  const [task, setTask] = useState({
    title: "",
    description: "",
    category: "None",
    status: "To do",
    deadline: ""
  });

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.title.trim()) {
      alert("Task title is required");
      return;
    }

    setTask({
      title: "",
      description: "",
      category: "Work",
      deadline: ""
    });

    createTask(task)
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-5 text-center">
        Add New Task
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Task Title
          </label>
          <input
            type="text"
            name="title"
            value={task.title}
            onChange={handleChange}
            placeholder="Enter task title"
            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Description
          </label>
          <textarea
            name="description"
            value={task.description}
            onChange={handleChange}
            rows="3"
            placeholder="Enter task description"
            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Category
          </label>
          <input
            type="text"
            name="category"
            value={task.category}
            onChange={handleChange}
            className="mt-1 w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >

          </input>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Status
          </label>
          <select
            name="status"
            value={task.status}
            onChange={handleChange}
            className="mt-1 w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value='To do'>To do</option>
            <option value='Pendig'>Pendig</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Deadline
          </label>
          <input
            type="date"
            name="deadline"
            value={task.deadline}
            onChange={handleChange}
            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}
