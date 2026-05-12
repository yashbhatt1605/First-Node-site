const Chart = ({ data }) => {
    return (
        <div style={{ border: "1px solid #000", padding: "10px" }}>
            <h3>Chart</h3>

            {data.map((item, index) => (
                <p key={index}>
                    {item.label}: ₹{item.value}
                </p>
            ))}
        </div>
    );
};

export default Chart;