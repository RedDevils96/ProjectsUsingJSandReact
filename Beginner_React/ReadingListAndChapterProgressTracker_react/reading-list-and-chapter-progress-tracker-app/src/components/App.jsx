
import { useState } from "react";
import BookTitleInputComponent from "./BookTitleInputComponent";
import TotalChaptersInputComponent from "./TotalChaptersInputComponent";
import AddBookTitlesAndChaptersComponent from "./AddBookTitlesAndChaptersComponent";
import ShowBookProgressDetails from "./ShowBookProgressDetails";
import EmptyListMessageComponent from "./EmptyListMessageComponent";

function App() {

  const [bookTitleInput, setBookTitleInput] = useState('');
  const [totalChapterInput, setTotalChapterInput] = useState('');

  const [bookId, setBookId] = useState(1);

  const [bookTitlesAndChaptersList, setBookTitlesAndChaptersList] = useState([]);

  return (
    <>

      <BookTitleInputComponent
        bookTitleInput={bookTitleInput}
        setBookTitleInput={setBookTitleInput} />

      <br />

      <TotalChaptersInputComponent
        totalChapterInput={totalChapterInput}
        setTotalChapterInput={setTotalChapterInput} />

      <br />

      <AddBookTitlesAndChaptersComponent
        bookTitlesAndChaptersList={bookTitlesAndChaptersList}
        setBookTitlesAndChaptersList={setBookTitlesAndChaptersList}
        bookTitleInput={bookTitleInput}
        setBookTitleInput={setBookTitleInput}
        totalChapterInput={totalChapterInput}
        setTotalChapterInput={setTotalChapterInput}
        bookId={bookId}
        setBookId={setBookId}
      />

      <ShowBookProgressDetails
        bookTitlesAndChaptersList={bookTitlesAndChaptersList}
        setBookTitlesAndChaptersList={setBookTitlesAndChaptersList} />

      <EmptyListMessageComponent
        bookTitlesAndChaptersList={bookTitlesAndChaptersList} />

    </>
  )
}

export default App;
