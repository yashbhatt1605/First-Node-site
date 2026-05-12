import API from "./api";

// ✅ Get Insights (AI)
export const getInsights = async () => {
    const res = await API.get("/insights"); // 🔥 FIXED
    return res.data;
};

// ✅ Get Budget
export const getBudget = async () => {
    const res = await API.get("/budget");
    return res.data;
};

// ✅ Set Budget
export const setBudget = async (data) => {
    const res = await API.post("/budget", data);
    return res.data;
};

// ✅ Get Notifications
export const getNotifications = async () => {
    const res = await API.get("/notifications");
    return res.data;
};