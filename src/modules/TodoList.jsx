import { useContext } from "react"
import TodoItem from "../components/TodoItem"
import { Context } from "../context/Context"

const TodoList = () => {
    const {todos} = useContext(Context)
    return (
        <ul className="w-[60%] mx-auto">
            {todos.map(item => <TodoItem item={item} key={item.id}/>)}
        </ul>
    )
}

export default TodoList
