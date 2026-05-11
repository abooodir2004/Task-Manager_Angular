import { Injectable } from '@angular/core';
import { signal , computed} from '@angular/core';


export interface Task
{
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSignal= signal<Task[]>([
    {
      id: 1,
      title: "Task 1",
      description: "Description for Task 1",
      completed: true,
      createdAt: new Date('2026-04-20')
    },
    {
      id: 2,
      title: "Task 2",
      description: "Description for Task 2",
      completed: false,
      createdAt: new Date('2026-04-29')
    }
  ]);

  tasks = this.tasksSignal.asReadonly();
  completedTasks = computed(()=>
  {
    return this.tasksSignal().filter(tasks => tasks.completed)
  })

  activeTasks = computed(()=>
  {
    return this.tasksSignal().filter(tasks => !tasks.completed)
  })

  getTask(id: number)
  {
    return this.tasks().find(task => task.id === id)
  }

  addTask(title: string , description : string)
  {
    const newTask : Task = {
      id : this.tasks().length + 1,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };

    this.tasksSignal.update((tasks)=> [...tasks, newTask] )
  }

  deleteTask(id : number)
  {
    this.tasksSignal.update((tasks) => {return tasks.filter(task => task.id !== id)});
  }

  completedTask(id : number)
  {
    this.tasksSignal.update((tasks) => 
    {
      return tasks.map( task => {
        if(task.id === id)
        {
          return {...task, completed: true}
        }
        return task;
      })
    })
  }


}
