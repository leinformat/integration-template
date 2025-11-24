import axios from "axios";
import { config } from "../../config/env.config.js";

export const hubspotClient = axios.create({
  baseURL: "https://api.hubapi.com",
  headers: {
    Authorization: `Bearer ${config.HUBSPOT_TOKEN}`,
    "Content-Type": "application/json",
  },
});