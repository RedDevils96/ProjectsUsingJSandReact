function OversInputComponent({ oversInputValue, setOversInputValue }) {
    function handleOnChange(e) {
        setOversInputValue(e.target.value);
    }
    return (
        <>
            <label>
                Enter Over Number :
                {' '}<input value={oversInputValue} onChange={handleOnChange} />
            </label>
        </>
    )
}

export default OversInputComponent;