const calculateTotals = (incomes = [], expenses = []) => {
    const totalIncome = incomes.reduce(
        (acc, item) => acc + item.amount,
        0
    );

    const totalExpense = expenses.reduce(
        (acc, item) => acc + item.amount,
        0
    );

    const balance = totalIncome - totalExpense;

    return {
        totalIncome,
        totalExpense,
        balance,
    };
};

export default calculateTotals;