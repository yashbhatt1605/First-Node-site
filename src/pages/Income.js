import { useEffect, useState } from "react";
import {
    getIncome,
    addIncome,
    deleteIncome,
} from "../services/incomeService";

const Income = () => {

    const [income, setIncome] = useState([]);

    const [formData, setFormData] = useState({
        source: "",
        amount: "",
    });

    useEffect(() => {
        fetchIncome();
    }, []);

    const fetchIncome = async () => {
        const data = await getIncome();

        if (Array.isArray(data)) {
            setIncome(data);
        } else {
            setIncome([]);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await addIncome(formData);

            setFormData({
                source: "",
                amount: "",
            });

            fetchIncome();

        } catch (error) {
            alert("Failed to add income");
        }
    };

    const handleDelete = async (id) => {
        await deleteIncome(id);
        fetchIncome();
    };

    return (
        <div className="income-page">

            <h2 className="income-title">
                Income
            </h2>

            {/* FORM */}

            <form
                className="income-form"
                onSubmit={handleSubmit}
            >

                <input
                    type="text"
                    name="source"
                    placeholder="Income Source"
                    value={formData.source}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={handleChange}
                />

                <button type="submit">
                    Add Income
                </button>

            </form>

            {/* LIST */}

            <div className="income-list">

                {income.length === 0 ? (

                    <p className="empty-text">
                        No income data found
                    </p>

                ) : (

                    income.map((inc) => (

                        <div
                            className="income-card"
                            key={inc._id}
                        >

                            <div className="income-info">

                                <h3>
                                    {inc.source}
                                </h3>

                                <p>
                                    ₹ {inc.amount}
                                </p>

                            </div>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(inc._id)}
                            >
                                Delete
                            </button>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
};

export default Income;