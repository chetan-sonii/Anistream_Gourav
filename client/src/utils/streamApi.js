import axios from "axios";

const API = "http://localhost:8080/api/v1";

export const getStreamSource = async (malId) => {
  const res = await axios.get(`${API}/stream/${malId}`);
  return res.data.stream;
};
