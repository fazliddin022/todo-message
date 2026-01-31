import TodoForm from "./modules/TodoForm"
import TodoList from "./modules/TodoList"

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 to-purple-100"> 
      <TodoForm/>
      <TodoList/>
    </div>
  )
}

export default App
