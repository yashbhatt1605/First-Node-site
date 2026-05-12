import { useEffect, useState } from "react";
import API from "../services/api";

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    // Fetch Expenses
    const fetchExpenses = async () => {
        try {
            const res = await API.get("/expense");
            setExpenses(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Add Expense
    const addExpense = async (e) => {
        e.preventDefault();

        try {
            await API.post("/expense", {
                title,
                amount,
            });

            setTitle("");
            setAmount("");

            fetchExpenses();
        } catch (error) {
            console.log(error);
            alert("Failed to add expense");
        }
    };

    // Delete Expense
    const deleteExpense = async (id) => {
        try {
            await API.delete(`/expense/${id}`);
            fetchExpenses();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="page-content">
            <div className="card">
                <h1>Expenses</h1>

                {/* FORM */}
                <form className="expense-form" onSubmit={addExpense}>
                    <input
                        type="text"
                        placeholder="Expense Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Add Expense
                    </button>
                </form>

                {/* LIST */}
                <div className="expense-list">
                    {expenses.length > 0 ? (
                        expenses.map((item) => (
                            <div className="expense-item" key={item._id}>
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>₹ {item.amount}</p>
                                </div>

                                <button
                                    className="delete-btn"
                                    onClick={() => deleteExpense(item._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    ) : (
                        <p>No expenses found</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Expenses;