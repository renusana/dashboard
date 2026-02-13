// Dashboard page (Line Chart + Animations)

import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
} from "chart.js";
import { motion } from "framer-motion";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
);

export default function Dashboard() {
    const data = {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        datasets: [
            {
                label: "Portfolio Value",
                data: [11000, 11500, 11200, 11800, 12500],
                borderColor: "#0d6efd",
                backgroundColor: "rgba(13,110,253,0.2)",
                tension: 0.4,
            },
        ],
    };

    const options = {
        animation: {
            duration: 1500,
            easing: "easeInOutQuart",
        },
        responsive: true,
        plugins: {
            legend: { display: true },
        },
    };

    const cardAnimation = {
        hidden: { opacity: 0, y: 30 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.2 },
        }),
    };

    const cardBg = [
        "linear-gradient(135deg, #e3f2fd, #bbdefb)",
        "linear-gradient(135deg, #e8f5e9, #c8e6c9)",
        "linear-gradient(135deg, #fff3e0, #ffe0b2)",
    ];

    return (
        <div className="container mt-4 text-center fs-1">
            <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                Dashboard
            </motion.h3>

            {/* Stats Cards */}
            <div className="row mt-3">
                {[
                    "💰 Portfolio: $12,500",
                    "📈 Profit: +$320",
                    "🔥 Top Coin: BTC",
                ].map((text, index) => (
                    <div className="col-md-4" key={index}>
                        <motion.div
                            className="card p-3 text-dark border-0"
                            style={{
                                background: cardBg[index],
                                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                            }}
                            variants={cardAnimation}
                            initial="hidden"
                            animate="visible"
                            custom={index}
                            whileHover={{ scale: 1.06 }}
                        >
                            <h6 className="fw-bold mb-1">{text}</h6>
                        </motion.div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <motion.div
                className="card p-4 mt-4 border-0"
                style={{
                    background: "linear-gradient(135deg, #f3e5f5, #fce4ec)",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Line data={data} options={options} />
            </motion.div>
        </div>
    );
}
