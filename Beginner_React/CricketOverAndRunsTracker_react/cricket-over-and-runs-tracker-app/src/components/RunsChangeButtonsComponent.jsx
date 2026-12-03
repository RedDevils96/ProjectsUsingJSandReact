function RunsChangeButtonsComponent({ thisOverId, oversList, setOversList }) {
    function handleOnClick(e) {
        setOversList(
            oversList.map(
                over => {
                    if (over.overId === thisOverId) {
                        return {
                            ...over,
                            runs:
                                ((e.target.innerText === '+6')
                                    ?
                                    (over.runs + 6)
                                    :
                                    (e.target.innerText === '+5')
                                        ?
                                        (over.runs + 5)
                                        :
                                        (e.target.innerText === '+4')
                                            ?
                                            (over.runs + 4)
                                            :
                                            (e.target.innerText === '+3')
                                                ?
                                                (over.runs + 3)
                                                :
                                                (e.target.innerText === '+2')
                                                    ?
                                                    (over.runs + 2)
                                                    :
                                                    (e.target.innerText === '+1')
                                                        ?
                                                        (over.runs + 1)
                                                        :
                                                        (0))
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
            {' '}<button onClick={handleOnClick}>+6</button>
            {' '}<button onClick={handleOnClick}>+5</button>
            {' '}<button onClick={handleOnClick}>+4</button>
            {' '}<button onClick={handleOnClick}>+3</button>
            {' '}<button onClick={handleOnClick}>+2</button>
            {' '}<button onClick={handleOnClick}>+1</button>
            {' '}<button onClick={handleOnClick}>Reset</button>
        </>
    )
}

export default RunsChangeButtonsComponent;