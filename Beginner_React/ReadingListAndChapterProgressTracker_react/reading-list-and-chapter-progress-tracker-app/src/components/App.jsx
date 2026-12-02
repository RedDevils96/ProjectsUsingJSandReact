import AddBookTitleComponent from "./AddBookTitleComponent";

import { useState } from "react";

function App() {

  const [bookTitleInput, setBookTitleInput] = useState('');

  return (
    <>

      <AddBookTitleComponent
        bookTitleInput={bookTitleInput}
        setBookTitleInput={setBookTitleInput} />


    </>
  )
}

export default App;
