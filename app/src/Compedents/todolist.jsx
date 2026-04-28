import React ,{useState} from "react";
import "./todolist.css";
function Todolist(){
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const[history,setHistory]=useState([]);
function handleinputchange(e){
    setInput(e.target.value);
}
function addTodo(){
    if (input !== "") {
        setTodos([...todos, input]);
        setInput("");
        setEditIndex(null);n
        setHistory([...history, `Added: ${input}`]);
      }
}
function deleteTodo(index){
    setHistory([...history, `Deleted: ${todos[index]}`]);
    setTodos(todos.filter((_, i) => i !== index));
}
function editTodo(index){
     setInput(todos[index]);
    setEditIndex(index);
    setHistory([...history, `Edited: ${todos[index]}`]);
}

    return (
        <div className="todolist">
            <h1 id ="h1">To do List</h1>
            <div>
                <input
                    type="text"
                    placeholder="Add a todo"
                    value={input}
                    onChange={handleinputchange}/>
                <button className="add-btn"
                onClick={addTodo}>{editIndex !== null ? "Update" : "Add"}</button>
            </div>
            <ol>
                {todos.map((todo, index) => (
                    <li id="i" key={index}>
                        <div>
                            {todo}
                        </div>
                       <button className="del-btn"
                        onClick={() =>deleteTodo(index)}>Delete</button>
                        <button className="edit-btn"
                        onClick={() =>editTodo(index)}>Edit</button>

                    </li>
                ))}
            </ol>
            <h2>History</h2>
            <ul>
                {history.map((item, index) => (
                    <li key={index}>{item}
                    
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default Todolist;