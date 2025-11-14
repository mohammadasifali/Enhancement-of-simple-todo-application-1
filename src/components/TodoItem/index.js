// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo} = props
  const {id, title} = todoDetails
  const ondeleteTodo = () => {
    deleteTodo(id)
  }
  return (
    <li className="todo-item-container">
      <p className="todo-item-title">{title}</p>
      <button className="delete-button" type="button" onClick={ondeleteTodo}>
        Delete
      </button>
    </li>
  )
}
export default TodoItem
