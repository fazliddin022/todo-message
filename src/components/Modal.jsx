
function Modal({children, showModal, setShowModal}){
    return (
        <div onClick={(e) => e.target.id == "wrapper" && setShowModal(false)} id="wrapper" className={`fixed ${showModal ? "" : "scale-0"} duration-300 top-0 bottom-0 left-0 right-0 bg-[#00000090] backdrop:blur`}>
            <div className="absolute bg-white top-0 bottom-0 left-0 right-0 m-auto w-150 h-60 rounded-2xl p-5">{children}</div>
        </div>
    )
}

export default Modal