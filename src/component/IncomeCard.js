const IncomeCard = ({ income, onDelete }) => {
    return (
        <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <h4>₹{income.amount}</h4>
            <p>{income.source}</p>

            <button onClick={() => onDelete(income._id)}>Delete</button>
        </div>
    );
};

export default IncomeCard;