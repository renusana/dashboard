// fetch the api

// src/services/api.jsx
import axios from "axios";

const API_URL = "https://api.coingecko.com/api/v3";

export const getMarketData = () => {
    return axios.get(
        `${API_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1`
    );
};

export const getCoinDetails = (id) => {
    return axios.get(`${API_URL}/coins/${id}`);
};

export const getCoinHistory = (id, days = 7) => {
    return axios.get(
        `${API_URL}/coins/${id}/market_chart?vs_currency=usd&days=${days}`
    );
};
