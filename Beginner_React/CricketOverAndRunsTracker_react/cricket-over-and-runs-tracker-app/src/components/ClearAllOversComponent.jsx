function ClearAllOversComponent({ setOversList,
    setOverId }) {
    function handleOnClick() {
        setOversList([]);
        setOverId(1);
    }
    return (
        <>
            <br />
            <button onClick={handleOnClick}>Clear All Overs</button>
        </>
    )
}

export default ClearAllOversComponent;