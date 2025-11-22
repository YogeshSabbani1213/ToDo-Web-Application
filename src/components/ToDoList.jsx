//ToDOlist-shows list in container. 

import React, { useState } from 'react'
import ToDoItem from './ToDoItem'



const ToDoList = () => {
    const [input, setInput] = useState("");
    function handleInputChange(e) {
        setInput(e.target.value);
    }

    const [todos, setTodos] = useState([]);
    const[editIndex,setEditIndex]=useState(null);

    function handleClick() {
        if(input==="")return;
        if(editIndex===null){
            setTodos([...todos, {text : input, completed : false}])
        }
        else{
            const updated=[...todos];
            updated[editIndex].text=input;
            setTodos(updated);
            setEditIndex(null);

        }
        setInput("");
    }

    function handleKeydown(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            handleClick();
        }
    }

    function deleteTask(indexToDelete){
        setTodos(todos => todos.filter((item, index) => index !== indexToDelete))
    }


    function editTask(indexToEdit){
        setInput(todos[indexToEdit].text);
        setEditIndex(indexToEdit);
    }

    function toggleCompleted(index){
        setTodos(todos =>
            todos.map((todo, indexOfTodo) =>
                indexOfTodo === index ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }

    return (
        <div>
            
            <div className='mainContainer'>
                <div className="Container">
                    <h3>TO-DO LIST</h3>
                    <div className="inbtn">
                        <input 
                            type="text" 
                            className='input' 
                            onChange={handleInputChange} 
                            onKeyDown={handleKeydown} 
                            value={input} 
                        />
                        <button className='btn' onClick={handleClick} >ADD</button>
                    </div>
                    <ToDoItem 
                        items={todos} 
                        deleteTask={deleteTask} 
                        editTask={editTask}
                        toggleCompleted={toggleCompleted}
                    />
                </div>
            </div>
        </div>
    )
}

export default ToDoList