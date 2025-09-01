import React, { useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";

function TaskManager() {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");
  const [changes, setChanges] = useState("");
  


  const onTodo = () => {
    if (todo === "") {
      return;
    }
    setTodos([...todos, { content: todo, isEdit: false ,isComplate:false}]);
    setTodo("");
  };

  const handleEdit = (item, index) => {
   
    setChanges(item.content);
    const newTodos = [...todos];
    newTodos[index].isEdit = !item.isEdit;
    setTodos(newTodos);
    
  };

  const handleDelete = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  
  };

  const saveChanges = (index) => {
    const newTodos = [...todos];
    newTodos[index].content = changes;
    newTodos[index].isEdit = false;
    setTodos(newTodos);
    setChanges("");
  };

  return (
    <div className="container">
      <div className="todo">
        <h2>ToDoList</h2>
        <div className="row">
          <input
            type="text"
            placeholder="Enter Task"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button onClick={onTodo}>Add</button>
        </div>
        <div>
          {todos.map((item, i) => (

            <div
           
              className="todo-list" 
              key={i}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              {item.isEdit ? (
                <span>
                  <input
                    type="text"
                    value={changes}
                    className="edit-input"
                    onChange={(e) => setChanges(e.target.value)}
                  />
        
                  <span onClick={() => saveChanges(i)}> <SaveIcon /></span>
                </span>
              ) : (
                <span className="text-todo">
              
                   {item.content}
                
                 </span>
              )}
      <div className="action-btn">
                <span onClick={() => handleEdit(item, i)}>
                  {item.isEdit ? <CloseIcon /> : <EditIcon />}
                </span>
                <span onClick={() => handleDelete(i)}>
                  <DeleteIcon />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TaskManager;

