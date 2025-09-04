import React from 'react'
import TodoList from './components/TodoList'
import TodoList2 from './components/TodoList2'

export default function App() {
  return (
    <div>
      <TodoList2></TodoList2>
      <hr />
      <br />
      <TodoList></TodoList>
    </div>
  )
}
