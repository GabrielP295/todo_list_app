import { Component, inject } from '@angular/core';
import { UsersService } from '../users-service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  db = inject(UsersService);

  formGroup = new FormGroup({
    content: new FormControl(''),
    completed: new FormControl(false),
  })

  readAllTodos() {
    return this.db.readAllTodos();
  }

  createTodo() {
    this.formGroup.get('content')?.value;
    return this.db.createTodo(this.formGroup.get('content')?.value??'');
  }

  changeCompletionStatus(id: string) {
    const newStatus = this.formGroup.get('completed')?.value;
    return this.db.changeCompletionStatus(
      id,
      newStatus??false
    );
  }
}
