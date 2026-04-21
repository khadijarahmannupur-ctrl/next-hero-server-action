import AddTask from '@/component/AddTask';
import TaskCard from '@/component/TaskCard';
import { createATask } from '@/lib/action';
import { getTasks } from '@/lib/tasks';
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const TasksPage = async() => {
    const data = await getTasks();
    const tasks = data.tasks
    return (
        <div className='container mx-auto mt-5'>
            <AddTask createATask ={createATask}></AddTask>
            <Link href='/tasks/new'>
               <Button variant='secondary'>Add Task</Button>
            </Link>
            <h2 className='text-3xl font-bold text-center my-10'>Tasks page {tasks.length}</h2>
            <div className='grid grid-cols-3 gap-5'>
                {
                    tasks.map(task => <TaskCard key={task.id} task={task}></TaskCard>)
                }
            </div>
        </div>
    );
};

export default TasksPage;