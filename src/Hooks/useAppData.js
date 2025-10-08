import axios from "axios";
import { useEffect, useState } from "react";

const useAppData = () => {
  const [useData, setUseData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios("../AppData.json")
      .then((data) => setUseData(data.data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);
  return { useData, error, loading };
};
export default useAppData;
