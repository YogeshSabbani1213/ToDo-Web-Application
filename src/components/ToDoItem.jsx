//ToDo Items- Displays Items

import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";


const ToDoItem = ({ items, deleteTask, editTask, toggleCompleted }) => {

    return (
        <div className='list-items'>
            <ul className='list'>
                {items.map((item, index) => (
                    <li key={index} className='btns'>
                        <div className="left-items">
                            <input
                                className='checkbox'
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => toggleCompleted(index)}
                            />

                            <span style={{ textDecoration: item.completed ? "line-through" : "none" }}>
                                {item.text}
                            </span>
                        </div>

                        <div className='btns1'>
                            <button className='icon-btn edit' >
                                <FontAwesomeIcon icon={faEdit}
                                    onClick={() => editTask(index)} />
                            </button>
                            <button className='icon-btn del' >
                                <FontAwesomeIcon icon={faTrash}
                                    onClick={() => deleteTask(index)}
                                />
                            </button>
                        </div>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ToDoItem