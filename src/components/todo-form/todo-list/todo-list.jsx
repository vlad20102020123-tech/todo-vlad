
function TodoForm  ({todos, onToggle, onDelete})  {
   
  return (
    <div>
      {todos.length == 0 ? (
        <p>Список дел пуст</p>
      ) : (
        <ul>
            {todos.map((todo) => {
                <li key={todo.id}>
                    <label>
                        <input type="checkbox"
                        checked={todo.done}
                         onChange={() => onToggle(todo.id)}
                        />
                        <span>{todo.text}</span>
                    </label>
                    <button onClick={() => onDelete(todo.id)}>X</button>
                </li>
            })}
        
        </ul>
      )}
    </div>
  )
}

export default TodoForm
