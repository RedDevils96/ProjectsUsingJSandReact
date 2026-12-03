import AddOverInputButtonComponent from "./AddOverInputButtonComponent";
import OversInputComponent from "./OversInputComponent";

import { useState } from "react";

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
        overId={overId}
        setOverId={setOverId}
      />
    </>
  )
}

export default App;
