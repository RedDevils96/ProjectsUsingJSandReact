function AddOverInputButtonComponent({ oversList, setOversList, oversInputValue,
    overId, setOverId
}) {
    function handleOnClick() {
        setOversList([
            ...oversList,
            {
                overId: overId,
                overNum: oversInputValue,
                runs: 0
            }
        ]);
        setOverId(prev => prev + 1);
    }
    return (
        <>
            <button onClick={handleOnClick}>Add Over</button>
        </>
    )
}

export default AddOverInputButtonComponent;