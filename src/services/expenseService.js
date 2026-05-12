import API from "./api";

// Add Expense
export const addExpense = async (data) => {
    const res = await API.post("/expenses", data);
    return res.data;
};

// Get Expenses
export const getExpenses = async () => {
    const res = await API.get("/expenses");
    return res.data;
};

// Update Expense
export const updateExpense = async (id, data) => {
    const res = await API.put(`/expenses/${id}`, data);
    return res.data;
};

// Delete Expense
export const deleteExpense = async (id) => {
    const res = await API.delete(`/expenses/${id}`);
    return res.data;
};