import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {addTodo} from "../features/todo/todoSlice";
function AddForm() {
    const [task,setTask] = useState('');
const dispatch = useDispatch();

    const submithandler = (e)=>{
        e.preventDefault();
        console.log(task);
        dispatch(addTodo(task));
        setTask("");
    }

    let styles={padding:"5px",borderRadius:"10px" ,fontSize:"15px"};
    return ( 
        <>
        <form onSubmit={submithandler}>
            <input type="text" placeholder='enter Todo'  onChange={(e)=> setTask(e.target.value)} style={styles}/>
            <button type="submit" style={{marginLeft:"15px"}} >Add</button>
        </form>
        </>
     );
}

export default AddForm;