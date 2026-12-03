function RemoveOverButtonComponent({ oversList,
    setOversList, thisOverId }) {
    function handleOnClick() {
        setOversList(
            oversList.filter(
                over => over.overId !== thisOverId
            )
        )
    }
    return (
        <>
            <button onClick={handleOnClick}>Remove Over</button>
        </>
    )
}

export default RemoveOverButtonComponent;