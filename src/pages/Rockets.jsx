// pages/Rockets.jsx
import { useEffect, useState } from "react";
import RocketCard from "../components/RocketCard";
import { fetchRockets } from "../api/spacex";

export default function Rockets() {
  const [rockets, setRockets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // به محض مونت شدن کامپوننت، درخواست API داده می‌شود
    fetchRockets()
      .then((data) => {
        setRockets(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching rockets:", err);
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-6 text-xl">Loading rockets…</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">Error: {error.message}</p>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-center">
        🚀 SpaceX Rockets
      </h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rockets.map((rocket) => (
          <RocketCard key={rocket.rocket_id} rocket={rocket} />
        ))}
      </div>
    </div>
  );
}
