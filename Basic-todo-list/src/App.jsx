import { useState } from 'react'
import InputBox from './components/InputBox'
import TodoList from './components/TodoList';
function App() {
  const [listTodo,setListTodo]=useState([]);
  let addTodo=(inputText)=>{
    setListTodo([...listTodo,inputText]);
  }
  const deleteTodo=(index)=>{
    // let newListTodo=[...listTodo,];
    // newListTodo.splice(index,1);
    // setListTodo(...newListTodo);
    setListTodo(listTodo.filter((_,i)=>i!==index));
  }

  return (
    <>
      <InputBox addList={addTodo}/>
      <hr/>
      {listTodo.map((listItem,i)=>{
        return (
          <TodoList key={i} item={listItem} index={i} onDelete={deleteTodo}></TodoList>
        )
      })}
      
      
    </>
  )
}

export default App
