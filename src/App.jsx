import React, { useState } from 'react'

import './App.css'

const Card=({children,className})=>(
  <div  className={className}>
    {children}
  </div>
)
const Button=({click,text,className})=>(
  <button onClick={click} className={className}>{text}</button>
)

const App=()=>{
  
  const [todo,settodo]=useState('')
  const [todolist,settodolist]=useState(()=>{
    const saved=localStorage.getItem('tasks')
    return saved? JSON.parse(saved):[]
  })
  
  const addtask=()=>{
    if (todo.trim()==='') return alert('enter task first and then click add task')
    const newtask={
      id:Date.now(),
      text:todo,
      completed:false
    }
    const duplicate=
      todolist.some((arr)=>arr.text.toLowerCase()===todo.toLowerCase())
    
    if (duplicate){

      return alert('task already exists')
    }
    const updated=[...todolist,newtask]
    settodolist(updated)
    localStorage.setItem('tasks',JSON.stringify(updated))
    settodo('')

  }
  const deletetask=(id)=>{

    const updated=todolist.filter((arr)=>arr.id !==id)
    settodolist(updated)
    localStorage.setItem('tasks',JSON.stringify(updated))
    alert('task removed')

  }
  const taskcompleted=(id)=>{

    const updated=todolist.map((arr)=>(arr.id===id ? {...arr,completed:!arr.completed}:arr))
    settodolist(updated)
    const toggleforcompleted=todolist.find((arr)=>arr.id==id)
    if(!toggleforcompleted.completed){
      alert('congrats!, task completed')
    }
    localStorage.setItem('tasks',JSON.stringify(updated))
    
  }
  return(
  <Card className={"border-2  m-5   rounded-sm  bg-lime-50"} >
    
      <input className='mr-2 p-1 border-orange-400 border text-green-900' type='text' placeholder='Enter task' value={todo} onChange={(e)=>settodo(e.target.value)}/>
      
      <Button className='ml-2 px-2 border text-center' text='Add task' click={addtask}/>
     
      
      
    
      <ul className='text-blue-700 '>
      {
        todolist.map((arr)=>(
        <li key={arr.id} className={arr.completed? 'line-through':'none'}>{arr.text}  <Button className='ml-2 px-2 border text-center' text='Remove task' click={()=>deletetask(arr.id)}/> <Button className='m-2 px-2  border text-center' text={arr.completed? 'undo':'complete'} click={()=>taskcompleted(arr.id)}  /></li>
      ))
      }
      </ul>
      
    
  </Card>
  )
}
 

export default App
