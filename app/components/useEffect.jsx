import { useState, useEffect } from "react";

export function Welcome() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // state loading

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // selesai loading
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <p>Loading data...</p>;
  }

  return (
    <div>
      {data.length > 0 ? (
        <ol>
          {data.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong> - {item.email}
            </li>
          ))}
        </ol>
      ) : (
        <p>Tidak ada data ditemukan</p>
      )}
    </div>
  );
}
