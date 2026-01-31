import { useContext } from "react"
import { Context } from "../context/Context"

const TodoForm = () => {
    // data = {todos, setTodos} 
    const {createTodo} = useContext(Context)
    function handleSubmit(evt){
        evt.preventDefault()
        createTodo(evt.target.todoInp.value)
        evt.target.reset()
    }
    return (
            <div className="flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
                    <form onSubmit={handleSubmit} autoComplete="off" className="flex gap-3">
                        <input name="todoInp" type="text" placeholder="Add a new task..." className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"/>
                        <button type="submit" className="flex items-center justify-center gap-1 px-4 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 active:scale-95 transition">Add</button>
                    </form>
                </div>
            </div>
    )
}

export default TodoForm

