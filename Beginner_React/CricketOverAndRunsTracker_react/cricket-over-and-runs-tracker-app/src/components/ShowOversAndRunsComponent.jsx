import RunsChangeButtonsComponent from "./RunsChangeButtonsComponent";

function ShowOversAndRunsComponent({ oversList, setOversList }) {
    return (
        <>
            <ul>
                {
                    oversList.map(
                        over => <li key={over.overId}>
                            {over.overNum}{' '} {'('}Runs = {over.runs}{')'}
                            <RunsChangeButtonsComponent
                                thisOverId={over.overId}
                                oversList={oversList}
                                setOversList={setOversList} />
                        </li>
                    )
                }
            </ul>
        </>
    )
}

export default ShowOversAndRunsComponent;