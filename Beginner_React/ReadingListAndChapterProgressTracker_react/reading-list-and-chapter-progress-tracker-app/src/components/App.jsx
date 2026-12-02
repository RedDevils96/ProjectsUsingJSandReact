
import { useState } from "react";
import BookTitleInputComponent from "./BookTitleInputComponent";
import TotalChaptersInputComponent from "./TotalChaptersInputComponent";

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
