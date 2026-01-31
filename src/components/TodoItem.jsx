import { useContext, useState } from "react"
import Button from "./Button"
import { Context } from "../context/Context"
import Modal from "./Modal"

const TodoItem = ({item}) => {
    const [editModal, setEditModal] = useState(false)
    const [delModal, setDelModal] = useState(false)
    const [editValue, setEditValue] = useState(item.title);
    const {deleteTodo, toggleTodo, updateTodo} = useContext(Context)
    // Edit save
    function handleEditSave(e) {
        e.preventDefault();
        updateTodo(item.id, editValue);
        setEditModal(false);
    }


    return (
        <>
            <li className="flex items-center justify-between bg-white rounded-xl shadow-sm px-4 py-3 mb-3 hover:shadow-md transition">
                <div className="flex items-center gap-3">
                    <input type="checkbox" checked={item.isCompleted} onChange={() => toggleTodo(item.id)} className="w-5 h-5 accent-blue-500 cursor-pointer"/>
                    <p className="text-gray-800 text-base">{item.title}</p>
                </div>
                <div className="flex gap-2">
                    <Button onClick={() => setEditModal(true)}>Edit</Button>
                    <Button onClick={() => deleteTodo(item.id)} extraStyle={"!bg-red-100 !text-red-600 hover:!bg-red-200"}>Delete</Button>
                </div>
            </li>
            <Modal showModal={editModal} setShowModal={setEditModal}>

                <h2 className="text-lg font-bold mb-3">Edit Todo</h2>

                <form onSubmit={handleEditSave} className="flex gap-2">

                <input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-1 border px-3 py-2 rounded"
                />

                <button
                    type="submit"
                    className="bg-indigo-500 text-white px-4 rounded"
                >
                    Save
                </button>

                </form>

            </Modal>
            <Modal showModal={delModal} setShowModal={setDelModal}>
                <h2>Delete Qilmoqchimisiz</h2>
            </Modal>
        </>
    )
}

export default TodoItem
