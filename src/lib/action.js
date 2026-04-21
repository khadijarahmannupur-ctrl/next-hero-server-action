import { revalidatePath } from "next/cache";
import { postTask } from "./tasks";
import { redirect } from "next/navigation";

export const createATask = async(formData)=> {
     'use server'

    // const title = formData.length('title');
    // const description = formData.length('description');
    // const priority = formData.length('priority');
    // const status = formData.length('status');
    // const assignedTo = formData.length('assignedTo');

    // const newTask = {title, description, priority, status, assignedTo}

    const newTask = Object.fromEntries(formData.entries());
    console.log('Adding a task with name:', newTask);

    const res = await postTask(newTask);
    if(res.ok){
        revalidatePath('/tasks');
    }
    return res;

}

export const newTaskAction = async(formData)=> {
    'use server'
    const newTask = Object.fromEntries(formData.entries());
    console.log('Adding a task with name:', newTask);

    const res = await postTask(newTask);
    if(res.ok){
        revalidatePath('/tasks');
        redirect('/tasks')
    }
}