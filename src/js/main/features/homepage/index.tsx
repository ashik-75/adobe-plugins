import { useNavigate } from "react-router-dom";

export default function Homepage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-4 items-center justify-center h-full">
      <h1 className="text-2xl font-bold">Welcome!</h1>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => navigate("/jobs")}
      >
        Go to Jobs
      </button>
      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => navigate("/library")}
      >
        Go to Library
      </button>
    </div>
  );
}
