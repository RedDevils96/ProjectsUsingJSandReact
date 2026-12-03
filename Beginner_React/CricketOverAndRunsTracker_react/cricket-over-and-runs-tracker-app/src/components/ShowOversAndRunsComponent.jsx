import RemoveOverButtonComponent from "./RemoveOverButtonComponent";
import RunsChangeButtonsComponent from "./RunsChangeButtonsComponent";
import TogglePowerplayButtonComponent from "./TogglePowerplayButtonComponent";

function ShowOversAndRunsComponent({ oversList, setOversList }) {
    return (
        <>
            <ul>
                {
                    oversList.map(
                        over => <li key={over.overId}>
                            {over.overNum}{' '} {'('}Runs = {over.runs}{')'}
                            {' '}[{over.isPowerPlay ? "Powerplay" : "Normal"}]
                            <RunsChangeButtonsComponent
                                thisOverId={over.overId}
                                oversList={oversList}
                                setOversList={setOversList} />
                            <TogglePowerplayButtonComponent
                                thisOverId={over.overId}
                                oversList={oversList}
                                setOversList={setOversList}
                                thisOver={over} />
                            <RemoveOverButtonComponent
                                oversList={oversList}
                                setOversList={setOversList}
                                thisOverId={over.overId} />
                        </li>
                    )
                }
            </ul>
        </>
    )
}

export default ShowOversAndRunsComponent;