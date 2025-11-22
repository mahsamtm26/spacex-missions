// pages/RocketDetails.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchRocketById } from "../api/spacex";

export default function RocketDetails() {
  const { id } = useParams(); // گرفتن پارامتر از URL: rocket_id
  const [rocket, setRocket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRocketById(id)
      .then((data) => {
        setRocket(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching rocket detail:", err);
        setError(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="p-6 text-xl">Loading rocket details…</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">Error: {error.message}</p>;
  }

  if (!rocket) {
    return <p className="p-6">No rocket found.</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold">{rocket.rocket_name}</h1>
      <p className="mt-4 text-lg leading-7">{rocket.description}</p>

      <div className="mt-6 text-lg space-y-2">
        <p>
          <span className="font-semibold">Country:</span> {rocket.country}
        </p>
        <p>
          <span className="font-semibold">Company:</span> {rocket.company}
        </p>
        <p>
          <span className="font-semibold">Active:</span>{" "}
          {rocket.active ? "Yes" : "No"}
        </p>
        <p>
          <span className="font-semibold">First flight:</span> {rocket.first_flight}
        </p>
        <p>
          <span className="font-semibold">Cost per launch:</span> {rocket.cost_per_launch.toLocaleString()} USD
        </p>
      </div>

      {rocket.flickr_images && rocket.flickr_images.length > 0 && (
        <div className="mt-6 grid gap-4 grid-cols-1 md:grid-cols-2">
          {rocket.flickr_images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${rocket.rocket_name} image ${idx + 1}`}
              className="rounded-lg shadow-md"
            />
          ))}
        </div>
      )}
    </div>
  );
}