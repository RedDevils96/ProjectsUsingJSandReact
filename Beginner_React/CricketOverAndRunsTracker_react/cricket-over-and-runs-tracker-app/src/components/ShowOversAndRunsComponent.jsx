function ShowOversAndRunsComponent({ oversList }) {
    return (
        <>
            <ul>
                {
                    oversList.map(
                        over => <li key={over.overId}>
                            {over.overNum}{' '} {'('}{over.runs}{')'}
                        </li>
                    )
                }
            </ul>
        </>
    )
}

export default ShowOversAndRunsComponent;