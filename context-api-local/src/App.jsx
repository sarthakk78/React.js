import { useEffect, useState } from "react"
import { ToDoProvider } from "./context/ToDoContext";
import TodoForm from "./assets/components/ToDoForm";
import TodoItem from "./assets/components/ToDoItem";


function App() {
  const [todos , setToDos]=useState([]);

  const addToDo=(todo)=>{
    setToDos((prev)=>[{id:Date.now() , ...todo} , ...prev ])
  }
  const updatedToDo=(id , todo)=>{
      setToDos((prev)=>prev.map((prevToDo)=>(prevToDo.id===id ?todo :prevToDo)))
  }

  const deleteToDo=(id)=>{
     setToDos((prev)=>prev.filter((todo)=>todo.id!==id))
  }

  const  toggleComplete=(id)=>{
  setToDos((prev)=>prev.map((prevToDo)=>(prevToDo.id===id ? {...prevToDo , completed:! prevToDo.completed}:prevToDo)))
  }




  useEffect(()=>{
   const todos=JSON.parse(localStorage.getItem('todos'));
   if(todos && todos.length>0) setToDos(todos);
  } ,[])

  useEffect(()=>{
     localStorage.setItem('todos',JSON.stringify(todos));
  },[todos])
  





  return (
  <ToDoProvider value={{todos , addToDo ,updatedToDo ,  toggleComplete , deleteToDo }}> 
 <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                      
                        {todos.map((todo)=>(
                          <div className="w-full" key={todo.id}>
                                 <TodoItem todo={todo}/>
                          </div>
                       ) )}
                    
                    </div>
                </div>
            </div>
            </ToDoProvider>
  )  
 
}

export default App
