import axios from "axios";
import { attachDemoMockAdapter } from "./demoMockApi";

const api = axios.create({
	baseURL: "http://localhost:8080/api/v1",
	withCredentials: true,
	headers: {
		"Content-Type": "application/json",
	},
});

attachDemoMockAdapter(api);

export default api;

