const ExpenseCard = ({ expense, onDelete }) => {
    return (
        <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <h4>₹{expense.amount}</h4>
            <p>{expense.categoryId?.name}</p>
            <p>{expense.description}</p>

            <button onClick={() => onDelete(expense._id)}>Delete</button>
        </div>
    );
};

export default ExpenseCard;