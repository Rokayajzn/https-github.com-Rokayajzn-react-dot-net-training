import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If no URL is provided, there's nothing to fetch
    if (!url) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const json = await response.json();
        setData(json);
        setError(null);
      } catch (e) {
        setError(e.message); // Set the error state if an error occurs
        setData(null);       // Clear any existing data
      } finally {
        setLoading(false);   // Set loading to false once the fetch is complete
      }
    };

    fetchData();
  }, [url]); // <-- dependency array

  return { data, loading, error };
}

export default useFetch;
