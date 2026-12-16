import axios from 'axios';

function SearchFieldComponent({ images, setImages }) {
    const clientId = "prYKL2JZ6umlffxkMO_7yph4FlOYFUNPDV0ruDv0zeY";

    let url = "https://api.unsplash.com/search/photos?" +
        "client_id=" + clientId + "&per_page=20" + "&query=";

    const handleOnKeyUp = async (e) => {
        let query = e.target.value;
        if (e.keyCode === 13)
        //here 13 is key code for enter
        {
            await axios.get((url + query))
                .then(response => {
                    // Access the response data
                    const responseData = response.data;
                    // Process the response data here
                    console.log(responseData);
                    setImages((responseData.results).map((res, index) =>
                        [
                            {
                                id: index,
                                image: res.urls.raw
                            }
                        ]
                    ));
                })
                .catch(error => {
                    // Handle any errors
                    console.log("error");
                });
        }
    };

    return (
        <>
            <input onKeyUp={handleOnKeyUp} />
        </>
    )
}

export default SearchFieldComponent;