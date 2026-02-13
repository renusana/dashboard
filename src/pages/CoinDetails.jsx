// Coin details page

import { useParams } from "react-router-dom";

export default function CoinDetails() {
    const { id } = useParams();

    return (
        <div className="container mt-4">
            <h3>{id.toUpperCase()} Details</h3>
            <p>Chart coming soon...</p>
            <p>Coin description here</p>
        </div>
    );
}
