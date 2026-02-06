import id from '@angular/common/locales/extra/id';
import { Injectable } from '@angular/core';

interface todoItem {
  id: string;
  content: string;
  completed: boolean;
}

interface todoCollection {
  [id: string]: todoItem;
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private todos: todoCollection = {};

  createTodo(content: string): todoItem {
    const newTodo = {
      id: crypto.randomUUID(),
      content,
      completed: false,
    }
    this.todos[newTodo.id] = newTodo;
    return newTodo;
  }

  readAllTodos(): todoItem[] {
    return Object.values(this.todos)
  }

  changeCompletionStatus(id: string, currentStatus: boolean) {
    if (!this.todos[id]) {
      console.error(`Todo with id ${id} not found.`);
      return;
    }
    console.log(`Old ${this.todos[id].content} completion status:`, this.todos[id].completed);
    this.todos[id].completed = currentStatus;
    console.log(`New ${this.todos[id].content} completion status:`, this.todos[id].completed);
  }
}
