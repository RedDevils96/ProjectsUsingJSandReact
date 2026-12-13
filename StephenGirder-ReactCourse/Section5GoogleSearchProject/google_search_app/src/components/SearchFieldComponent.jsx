function SearchFieldComponent() {
    const handleOnKeyUp = (e) => {
        if (e.keyCode === 13)
        //here 13 is key code for enter
        {
            console.log(e.target.value);
        }
    };

    return (
        <>
            <input onKeyUp={handleOnKeyUp} />
        </>
    )
}

export default SearchFieldComponent;