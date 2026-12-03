import AddOverInputButtonComponent from "./AddOverInputButtonComponent";
import OversInputComponent from "./OversInputComponent";

import { useState } from "react";
import ShowOversAndRunsComponent from "./ShowOversAndRunsComponent";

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
    </>
  )
}

export default App;
