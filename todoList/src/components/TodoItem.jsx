import React from 'react'

function TodoItem({name, status}) {
  return (
    <div style={{display:'flex', justifyContent: 'space-between', padding: '0.2px', margin: '2px', border: '1px solid #1c1c1cff'}}>
      <h4>{name}</h4>
      <p>Status: {status ? "Completed" : "Pending"}</p>
    </div>
  )
}

export default TodoItem
