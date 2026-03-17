import { useNavigate } from 'react-router-dom';

export default function Unauthorized() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-red-500 mb-2">403</h1>
      <p className="text-gray-600 mb-6">
        You are not authorized to view this page.
      </p>
      <button onClick={() => navigate(-1)}
        className="bg-primary-600 text-white px-6 py-2 rounded-lg
                   hover:bg-primary-700 transition">
        Go Back
      </button>
    </div>
  );
}