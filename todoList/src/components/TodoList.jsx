import  { useState,useEffect } from 'react'
import TodoItem from './TodoItem';
import AddTodo from './AddTodo';

function TodoList() {
const [todos, setTodos] = useState([]);


const todolist= [
    {name: "Task 1", status:false},
    {name: "Task 2", status:false},
    {name: "Task 3", status:false}
]



useEffect(()=>{
setTodos(todolist);
},[])

useEffect(() => {


console.log('todos', todos)
}, [todos]);

  return (
    <div>
        <h2> Todo List </h2>
        <div><AddTodo setTodos={setTodos} todos={todos} /></div>
        <div>
            {todos.map((todo, index) => (
                <TodoItem key={index} name={todo.name} status={todo.status} />
            ))}
        </div>

    </div>
  )
}

export default TodoList
