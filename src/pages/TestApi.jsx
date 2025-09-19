// src/pages/TestApi.jsx
import { useEffect, useState } from "react";
import { fetchAllData } from "../services/api";

export default function TestApi() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAllData()
      .then((res) => {
        console.log("API Response:", res.data);
        setData(res.data);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  return (
    <div>
      <h1>COVID Data Test</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
