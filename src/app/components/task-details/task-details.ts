import { Component , inject , signal , computed} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {

   route = inject(ActivatedRoute);
   router = inject(Router)
   TaskService = inject(TaskService);
   taskId = signal<number | null>(null);
   task = computed(() =>{
   const id = this.taskId();
    if(!id) return undefined
    return this.TaskService.getTask(id)
   } );



  constructor()
  {
   const id = this.route.snapshot.paramMap.get('id');
   console.log("Task ID: ", id);

   if(id)
   {
    this.taskId.set(Number(id));
   }
  }

  deleteTask()
  {
  const id = this.taskId();
  if(id)
  {
    this.TaskService.deleteTask(id);
    this.router.navigate(['/']);

  }
  }

  completeTask()
  {
    const id = this.taskId();
    if(id)
    {
      this.TaskService.completedTask(id);
    }
  }
}
