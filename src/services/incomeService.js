import API from "./api";

// GET ALL INCOME
export const getIncome = async () => {
    try {
        const res = await API.get("/income");
        return res.data;
    } catch (error) {
        console.log("Income Fetch Error:", error.response?.data);
        return [];
    }
};

// ADD INCOME
export const addIncome = async (data) => {
    const res = await API.post("/income", data);
    return res.data;
};

// DELETE INCOME
export const deleteIncome = async (id) => {
    const res = await API.delete(`/income/${id}`);
    return res.data;
};