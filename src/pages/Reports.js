import { useEffect, useState } from "react";
import API from "../services/api";

const Reports = () => {

    const [income, setIncome] = useState([]);
    const [expenses, setExpenses] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {

        try {

            // GET INCOME
            const incomeRes = await API.get("/income");

            // GET EXPENSES
            const expenseRes = await API.get("/expense");

            setIncome(
                Array.isArray(incomeRes.data)
                    ? incomeRes.data
                    : []
            );

            setExpenses(
                Array.isArray(expenseRes.data)
                    ? expenseRes.data
                    : []
            );

        } catch (error) {

            console.log(error);
        }
    };

    // TOTAL INCOME
    const totalIncome = income.reduce(
        (acc, item) => acc + Number(item.amount),
        0
    );

    // TOTAL EXPENSE
    const totalExpense = expenses.reduce(
        (acc, item) => acc + Number(item.amount),
        0
    );

    // BALANCE
    const balance = totalIncome - totalExpense;

    return (
        <div className="page-content">

            <h1 className="page-title">
                Reports & Insights
            </h1>

            {/* SUMMARY */}

            <div className="report-grid">

                <div className="report-card income-card">

                    <h3>Total Income</h3>

                    <p>
                        ₹ {totalIncome}
                    </p>

                </div>

                <div className="report-card expense-card">

                    <h3>Total Expenses</h3>

                    <p>
                        ₹ {totalExpense}
                    </p>

                </div>

                <div className="report-card balance-card">

                    <h3>Balance</h3>

                    <p>
                        ₹ {balance}
                    </p>

                </div>

            </div>

            {/* INCOME LIST */}

            <div className="report-section">

                <h2>Recent Income</h2>

                {income.length === 0 ? (

                    <p>No income found</p>

                ) : (

                    income.map((item) => (

                        <div
                            className="transaction-item"
                            key={item._id}
                        >

                            <span>
                                {item.source}
                            </span>

                            <span>
                                ₹ {item.amount}
                            </span>

                        </div>
                    ))
                )}

            </div>

            {/* EXPENSE LIST */}

            <div className="report-section">

                <h2>Recent Expenses</h2>

                {expenses.length === 0 ? (

                    <p>No expenses found</p>

                ) : (

                    expenses.map((item) => (

                        <div
                            className="transaction-item"
                            key={item._id}
                        >

                            <span>
                                {item.title}
                            </span>

                            <span>
                                ₹ {item.amount}
                            </span>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
};

export default Reports;