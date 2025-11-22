import { Link } from "react-router-dom";


export default function MissionCard({ mission }) {
  return (
    <Link
      to={`/mission/${mission.mission_id}`}
      className="block p-4 bg-white rounded-lg shadow hover:shadow-lg transition transform hover:scale-105"
    >
      {/* mission name */}
      <h2 className="text-lg font-semibold text-gray-900">
        {mission.mission_name}
      </h2>

      {/*mission description */}
      <p className="text-sm text-gray-600 mt-2">
        {mission.description?.slice(0, 100) ?? "No description"}…
      </p>

      {/* mission manufacturers */}
      <p className="mt-2 text-xs text-gray-500">
        Manufacturers: {mission.manufacturers?.join(", ") ?? "N/A"}
      </p>

      {/* mission.wikipedia */}
      {mission.wikipedia && (
        <p className="mt-2 text-xs text-blue-600 underline">
          <a href={mission.wikipedia} target="_blank" rel="noreferrer">
            Wikipedia
          </a>
        </p>
      )}
    </Link>
  );
}


