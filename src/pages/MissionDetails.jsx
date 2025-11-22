
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMissionById } from "../api/spacex";
import { useNavigate } from "react-router-dom";

export default function MissionDetails() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [mission, setMission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMissionById(id)
      .then((data) => {
        setMission(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching mission:", err);
        setError(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>
      <p className="ml-4 text-lg">Loading mission details…</p>
    </div>
  );
}
  if (error) return <p className="p-6 text-red-600">Error: {error.message}</p>;
  if (!mission) return <p className="p-6">Mission not found.</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
    <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        ← Back
      </button>
      <h1 className="text-3xl font-bold">{mission.mission_name}</h1>
      <p className="mt-4 text-lg leading-7">{mission.description}</p>

      <div className="mt-6 space-y-2">
        <p><span className="font-semibold">Mission ID:</span> {mission.mission_id}</p>
        <p><span className="font-semibold">Manufacturers:</span> {mission.manufacturers?.join(", ")}</p>
        <p><span className="font-semibold">Wikipedia:</span> <a href={mission.wikipedia} target="_blank" rel="noreferrer" className="text-blue-600 underline">{mission.wikipedia}</a></p>
        <p><span className="font-semibold">Website:</span> {mission.website}</p>
        <p><span className="font-semibold">Twitter:</span> {mission.twitter}</p>
      </div>
    </div>
  );
}

