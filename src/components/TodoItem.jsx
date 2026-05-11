import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext';

function TodoItem({ task }) {
   const [taskEditable, setTaskEditable] = useState(false)
   const [msg, setMsg] = useState(task.task)
   const { updateTask, deleteTask, markComplete } = useTodo()

   const handleEditSave = () => {
      if(task.completed) return;

      if(taskEditable) {
         updateTask(task.id, {...task, task: msg})
      }
      setTaskEditable(!taskEditable)
   }

   return (
      <div
         className={`group flex items-center gap-3 rounded-lg px-4 py-3 shadow-md transition-all duration-300
         ${
            task.completed ? "bg-green-100 border border-green-300" : "bg-white border border-gray-200 hover:shadow-lg"
         }`}
      >
         <input
            type="checkbox"
            checked={task.completed}
            onChange={() => markComplete(task.id)}
            className="cursor-pointer w-5 h-5 accent-green-500"   
         />
         <input
            type="text"
            className={`flex-1 bg-transparent outline-none text-lg transition-all
            ${
               taskEditable ? "border-b-2 border-blue-400" : "border-none"
            }
            ${
               task.completed ? "line-through text-gray-500" : "text-gray-800"
            }`}
            value={msg}
            readOnly={!taskEditable}
            onChange={(e) => setMsg(e.target.value)}
         />

         {/* Edit, Save Button */}
         <button
            className="rounded-lg px-3 py-1 text-sm font-medium bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 transition"
            onClick={handleEditSave}
            disabled={task.completed}
         >
            {taskEditable ? " Save" : " Edit"}
         </button>

         {/* Delete Button */}
         <button
            className="rounded-lg px-3 py-1 text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition"
            onClick={() => deleteTask(task.id)}
         >
            ❌ Delete
         </button>
      </div>
   );
}

export default TodoItem;
