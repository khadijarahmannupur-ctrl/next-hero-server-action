import { createATask, newTaskAction } from '@/lib/action';
import { Input, Label, ListBox, TextField, Select, Button } from '@heroui/react';
import React from 'react';

const NewTask = () => {
    return (
        <div className='w-1/3 mx-auto my-10'>
            <h2 className='text-2xl font-bold'>Add A NewTask</h2>
            <form action={newTaskAction} className="flex flex-col gap-4">
                <TextField className="w-full" name="title" type="text">
                    <Label>Title</Label>
                    <Input placeholder="Enter your Task Title" />
                </TextField>
                <TextField className="w-full" name="description" type="text">
                    <Label>Description</Label>
                    <Input placeholder="Enter your Task Description" />
                </TextField>

                <Select name='priority' className="w-full" placeholder="Select one">
                    <Label>Priority</Label>
                    <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            <ListBox.Item id="low" textValue="Low">
                                Low
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="medium" textValue="Medium">
                                Medium
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="high" textValue="High">
                                High
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                        </ListBox>
                    </Select.Popover>
                </Select>

                <Select name='status' className="w-full" placeholder="Select one">
                    <Label>Status</Label>
                    <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            <ListBox.Item id="pending" textValue="Pending">
                                Pending
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="in-progress" textValue="In Progress">
                                In Progress
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="completed" textValue="Completed">
                                Completed
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                        </ListBox>
                    </Select.Popover>
                </Select>

                <TextField className="w-full" name="assignedTo">
                    <Label>Assigned To</Label>
                    <Input placeholder="Task Assigned To" />
                </TextField>

                <Button slot="close" variant="secondary">
                    Cancel
                </Button>
                <Button slot="close" type='submit'>Submit Task</Button>

            </form>
        </div>
    );
};

export default NewTask;