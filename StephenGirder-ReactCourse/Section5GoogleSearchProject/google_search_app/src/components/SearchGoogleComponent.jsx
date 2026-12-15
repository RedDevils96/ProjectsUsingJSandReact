function SearchGoogleComponent({ images }) {
    return (
        <>
            <ul className="search-result">
                {
                    images.map(
                        (perImage, index) =>
                            <li key={index}>
                                <img src={perImage[0].image} />
                            </li>
                    )
                }
            </ul>
        </>
    )
}

export default SearchGoogleComponent;