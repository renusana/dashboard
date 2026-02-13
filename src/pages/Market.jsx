import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMarketData } from "../services/api";

export default function Market() {
    const [coins, setCoins] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getMarketData()
            .then((res) => {
                setCoins(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError("API limit exceeded. Please try again later.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="text-center mt-5">Loading market data...</div>;
    }

    if (error) {
        return <div className="alert alert-danger mt-4">{error}</div>;
    }

    return (
        <div className="container mt-4">
            <h3>Market Prices</h3>

            {/* Search */}
            <div className="position-relative mb-3">
                <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3"></i>
                <input
                    className="form-control ps-5"
                    placeholder="Search coin"
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Table */}
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Coin</th>
                        <th>Price</th>
                        <th>24h</th>
                    </tr>
                </thead>
                <tbody>
                    {coins
                        .filter((coin) =>
                            coin.name.toLowerCase().includes(search.toLowerCase())
                        )
                        .slice(0, 10)
                        .map((coin) => (
                            <tr key={coin.id}>
                                <td>
                                    <Link to={`/coin/${coin.id}`}>
                                        {coin.name}
                                    </Link>
                                </td>
                                <td>${coin.current_price}</td>
                                <td
                                    className={
                                        coin.price_change_percentage_24h > 0
                                            ? "text-success"
                                            : "text-danger"
                                    }
                                >
                                    {coin.price_change_percentage_24h.toFixed(2)}%
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
}
