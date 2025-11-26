import React from "react";
import { useState } from "react";
import './todo.css'

export function Todo()
{
    const [text , setText]=useState([]);

    let saveToDo=(event)=>{
       
        let todoname=event.target.todoname.value;
        if(!text.includes(todoname)){
            setText(todoname)
        }
        else{
            alert("alredy exist")
        }
        alert(todoname)
        event.preventDefault();
    }

    return(
        <div className="container" >
            <h1>Todo List</h1>
            <form onSubmit={saveToDo}>
                <input type="text" name="todoname" />
                <button>Save</button>
            </form>
            <div className="outerdiv">
                <ul>
                <li>{text}</li>
            </ul>
            </div>
            
        </div>
    )
}