import AddBookTitleComponent from "./AddBookTitleComponent";

import { useState } from "react";
import AddTotalChaptersComponent from "./AddTotalChaptersComponent";

function App() {

  const [bookTitleInput, setBookTitleInput] = useState('');
  const [totalChapterInput, setTotalChapterInput] = useState('');

  return (
    <>

      <AddBookTitleComponent
        bookTitleInput={bookTitleInput}
        setBookTitleInput={setBookTitleInput} />

      <br />

      <AddTotalChaptersComponent
        totalChapterInput={totalChapterInput}
        setTotalChapterInput={setTotalChapterInput} />
    </>
  )
}

export default App;
