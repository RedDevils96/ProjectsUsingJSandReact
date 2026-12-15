import SearchFieldComponent from "./SearchFieldComponent";

import { useState } from "react";
import SearchGoogleComponent from "./SearchGoogleComponent";

import ".././css/style-images.css";

function App() {

  const [images, setImages] = useState([]);

  return (
    <>
      <SearchFieldComponent
        images={images}
        setImages={setImages} />

      <SearchGoogleComponent
        images={images} />
    </>
  )
}

export default App;
