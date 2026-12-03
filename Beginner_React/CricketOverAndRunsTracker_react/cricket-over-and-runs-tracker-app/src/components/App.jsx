import AddOverInputButtonComponent from "./AddOverInputButtonComponent";
import OversInputComponent from "./OversInputComponent";

import { useState } from "react";
import ShowOversAndRunsComponent from "./ShowOversAndRunsComponent";
import ClearAllOversComponent from "./ClearAllOversComponent";
import SummaryCounterComponent from "./SummaryCounterComponent";

function App() {

  const [oversInputValue, setOversInputValue] = useState('');
  const [oversList, setOversList] = useState([]);
  const [overId, setOverId] = useState(1);

  return (
    <>
      <OversInputComponent
        oversInputValue={oversInputValue}
        setOversInputValue={setOversInputValue} />

      <AddOverInputButtonComponent
        oversList={oversList}
        setOversList={setOversList}
        oversInputValue={oversInputValue}
        setOversInputValue={setOversInputValue}
        overId={overId}
        setOverId={setOverId}
      />

      <ShowOversAndRunsComponent
        oversList={oversList}
        setOversList={setOversList}
      />

      {(oversList.length > 0) ?
        <SummaryCounterComponent
          oversList={oversList} />
        :
        ''
      }

      {
        (oversList.length > 0)
          ?
          <ClearAllOversComponent
            setOversList={setOversList}
            setOverId={setOverId} />
          :
          ''
      }
    </>
  )
}

export default App;
