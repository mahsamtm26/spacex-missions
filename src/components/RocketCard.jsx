// components/RocketCard.jsx
import { Link } from "react-router-dom";

/**
 * کامپوننت کارت راکت
 * @param {Object} props
 * @param {Object} props.rocket — شی راکت
 */
export default function RocketCard({ rocket }) {
  return (
    <Link
      to={`/rocket/${rocket.rocket_id}`}
      className="block p-5 bg-white rounded-xl shadow hover:shadow-lg transition duration-200"
    >
      <h2 className="text-xl font-bold">{rocket.rocket_name}</h2>
      <p className="mt-3 text-gray-700 text-sm">
        {rocket.description.length > 120
          ? rocket.description.slice(0, 120) + "…"
          : rocket.description}
      </p>
      <p className="mt-2 text-xs text-gray-500">
        Country: {rocket.country}
      </p>
    </Link>
  );
}