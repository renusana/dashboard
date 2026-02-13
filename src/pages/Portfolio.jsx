// Portfolio page (Pie Chart)

import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Portfolio() {
    const data = {
        labels: ["Bitcoin", "Ethereum", "Solana"],
        datasets: [
            {
                data: [50, 30, 20],
                backgroundColor: ["#f7931a", "#627eea", "#14f195"],
            },
        ],
    };

    return (
        <div className="container mt-4">
            <h3>My Portfolio</h3>

            <div className="row">
                <div className="col-md-6">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Coin</th>
                                <th>Amount</th>
                                <th>P/L</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Bitcoin</td>
                                <td>0.5</td>
                                <td className="text-success">+$200</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="col-md-6">
                    <div className="card p-2">
                        <Pie data={data} />
                    </div>
                </div>
            </div>
        </div>
    );
}
