function SummaryCounterComponent({ oversList }) {
    return (
        <>
            <h5>Total Overs = {oversList.length}</h5>
            <h5>Total Runs = {
                oversList.reduce(
                    (sum, over) => {
                        return sum + over.runs
                    }, 0
                )}</h5>
            <h5>Count of Powerplay Overs = {
                oversList.reduce(
                    (sum, over) => {
                        if (over.isPowerPlay) {
                            return sum + 1
                        }
                        return sum
                    }, 0
                )
            }
            </h5>
        </>
    )
}

export default SummaryCounterComponent;