export const SubmitButton = () => {
    const handleSubmit = () => {
        console.log('Pipeline submitted!');
    };

    return (
        <div className="submit-container">
            <button 
                type="button" 
                className="submit-button"
                onClick={handleSubmit}
            >
                Submit Pipeline
            </button>
        </div>
    );
}
