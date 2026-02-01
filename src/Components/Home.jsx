import React, { useContext } from 'react'
import AddTask from './AddTask';
import TaskList from './TaskList';
import { TaskContext } from '../Contexts/TaskContext';

const Home = () => {
    const context = useContext(TaskContext)
    const {tasks} = context

    return (
        <>
            <div className="min-h-screen bg-gray-100 p-10">
                <AddTask />
                <TaskList tasks={tasks} />
            </div>
        </>
    )
}

export default Home
