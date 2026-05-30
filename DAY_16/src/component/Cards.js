export default function Cards({ val }) {

    return (
        <div style={{
            border: "1px solid #ddd",
            borderRadius: "15px",
            padding: "20px",
            margin: "20px",
            width: "250px",
            backgroundColor: "#1e1e1e",
            color: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            textAlign: "center",
            transition: "0.3s"
        }}>

            <img
                src={val.image}
                alt={val.id}
                style={{
                    width: "80px",
                    height: "80px"
                }}
            />

            <h2 style={{
                textTransform: "capitalize",
                marginTop: "10px"
            }}>
                {val.id}
            </h2>

            <h3 style={{
                color: "#00ff99"
            }}>
                Price: ${val.current_price}
            </h3>

            <h4 style={{
                color: "#ffcc00"
            }}>
                Rank: {val.market_cap_rank}
            </h4>

        </div>
    )
}