import { AuthProvider, useAuth } from "./auth/AuthContext";
import LoginPage from "./auth/LoginPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CharacterCard from "./components/CharacterCard";
import CharacterModal from "./components/CharacterModal";
import Loader from "./components/Loader";
import axios from "axios";
import { useEffect, useState } from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function MainApp() {
  const { user, logout } = useAuth();
  const [characters, setCharacters] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const fetchCharacters = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`https://swapi.dev/api/people/?page=${page}`);
      const data = res.data.results;
      setCharacters(data);
      setFiltered(data);
      toast.success("Data fetched successfully!");
    } catch (err) {
      setError("Failed to fetch data");
      toast.error(" Error fetching characters!");
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  useEffect(() => {
    fetchCharacters(page);
  }, [page]);

  if (!user) return <LoginPage />;

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <Header onLogout={logout} user={user} />

      <div className="flex-1 container mx-auto px-4 py-8">
       
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 bg-white p-4 rounded-xl shadow-md border border-gray-100">
          <div className="relative w-full md:w-1/3">
            <FiSearch className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value.toLowerCase())}
              placeholder="Search character..."
              className="w-full pl-10 pr-4 py-2 border-2 border-yellow-500 bg-white rounded-md focus:ring-2 focus:ring-yellow-300"
            />
          </div>

          <div className="relative w-full md:w-1/4">
            <FiFilter className="absolute left-3 top-3 text-gray-400 text-lg" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md bg-white focus:ring-2 focus:ring-yellow-400"
            >
              <option value="">All</option>
              <option value="homeworld">By Homeworld</option>
              <option value="film">By Film</option>
              <option value="species">By Species</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader />
          </div>
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((char, index) => (
              <CharacterCard
                key={index}
                character={char}
                onClick={() => setSelectedCharacter(char)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}

      <Footer />
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
