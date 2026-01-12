import axios from "axios";


const FINNHUB_BASE_URL = process.env.FINNHUB_BASE_URL;

export const finnhubClient = axios.create({
  baseURL: FINNHUB_BASE_URL,
  params: {
    token: process.env.FINNHUB_API_KEY as string,
  },
});
