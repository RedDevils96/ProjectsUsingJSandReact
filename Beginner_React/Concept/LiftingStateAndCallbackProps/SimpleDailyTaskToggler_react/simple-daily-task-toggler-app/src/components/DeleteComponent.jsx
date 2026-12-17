function DeleteComponent({ handleDelete }) {
    function handleOnClick() {
        handleDelete();
    }
    return (
        <>
            <button onClick={handleOnClick}>Delete</button>
        </>
    )
}

export default DeleteComponent;