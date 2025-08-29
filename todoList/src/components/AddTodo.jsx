import  { useEffect, useState } from 'react'

function AddTodo({setTodos,todos}) {
const [input, setInput] = useState("");
    const handleAdd = (e) => {
        console.log('handle change', e.target.value)
        if(input===""){
            alert("Please input task first");
            return;
        }

        setTodos(prevTodos => [...prevTodos, {name: input, status: false}]);
          setInput("");
    };
    
    const handleInput=(e)=>{
        console.log('handle change', e.target.value)
        setInput(e.target.value);

    }
    useEffect(()=>{
        console.log('input', input) 
    },[todos])
  return (
    <div>
      <div>
            <input onChange={handleInput} type="text" value={input} placeholder="Add a new task" />
            <button onClick={handleAdd}>Add Task</button>
        </div>
    </div>
  )
}

export default AddTodo
