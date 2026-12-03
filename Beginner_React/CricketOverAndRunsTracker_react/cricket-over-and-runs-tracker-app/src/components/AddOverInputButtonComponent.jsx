function AddOverInputButtonComponent({ oversList, setOversList, oversInputValue,
    setOversInputValue, overId, setOverId
}) {
    function handleOnClick() {
        setOversList([
            ...(oversList.filter(
                over =>
                    over.overNum !== oversInputValue
            )),
            {
                overId: overId,
                overNum: oversInputValue,
                runs: 0,
                isPowerPlay: false
            }
        ]);
        setOverId(prev => prev + 1);
        setOversInputValue('');
    }
    return (
        <>
            <button disabled={oversInputValue === ''} onClick={handleOnClick}>Add Over</button>
        </>
    )
}

export default AddOverInputButtonComponent;