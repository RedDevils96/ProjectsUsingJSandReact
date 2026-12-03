function TogglePowerplayButtonComponent({ thisOverId, oversList,
    setOversList, thisOver }) {
    function handleOnClick() {
        setOversList(
            oversList.map(
                over => {
                    if (over.overId === thisOverId) {
                        return {
                            ...over,
                            isPowerPlay: !over.isPowerPlay
                        }
                    }
                    else {
                        return {
                            ...over
                        }
                    }
                }
            )
        )
    }
    return (
        <>
            {' '}
            <button onClick={handleOnClick}>{(thisOver.isPowerPlay
                ? "Make Normal Over" : "Make Powerplay Over")}</button>
        </>
    )
}

export default TogglePowerplayButtonComponent;