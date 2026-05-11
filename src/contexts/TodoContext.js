import { createContext, useContext } from "react";

export const TodoContext = createContext({
   todos: [
      {
         id: 1,
         task: 'taskTitle',
         completed: false
      }, // {}, {}  others will be added dynamically
   ],
   addTask: (task) => {},
   updateTask: (id, task) => {},
   deleteTask: (id) => {},
   markComplete: (id) => {}
})

export const TodoProvider = TodoContext.Provider

export function useTodo() {
   return useContext(TodoContext)
}