import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";
import "./Todo.css";

export default function Todo(){
    const todos = useSelector((state)=>{
        return state.todos;
    });
    const dispatch = useDispatch();

    console.log(todos);
    const clickhandler = (id)=>{
        dispatch(deleteTodo(id));
    };

    const markDone = (id)=>{
        dispatch(markAsDone(id));
    }
    return (
        <>
        <AddForm/>
         <h2 style={{color:"pink"}}>Todo List</h2>
        <ul>
           {todos.map((todo)=>
                <li key={todo.id} className="todo">
                    <span className={todo.isDone ? 'task-done' : ''}>{todo.task}</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <button onClick={()=> clickhandler(todo.id)}>Delete</button>  &nbsp;
                    <button onClick={()=> markDone(todo.id)}>Mark as Done</button>
                </li>
                
            )
            }
        
        </ul>
        </>
    );
}