import BookTitleInputComponent from "./AddBookTitleComponent";
import TotalChaptersInputComponent from "./AddTotalChaptersComponent";

import { useState } from "react";

function App() {

  const [bookTitleInput, setBookTitleInput] = useState('');
  const [totalChapterInput, setTotalChapterInput] = useState('');

  return (
    <>

      <BookTitleInputComponent
        bookTitleInput={bookTitleInput}
        setBookTitleInput={setBookTitleInput} />

      <br />

      <TotalChaptersInputComponent
        totalChapterInput={totalChapterInput}
        setTotalChapterInput={setTotalChapterInput} />
    </>
  )
}

export default App;
