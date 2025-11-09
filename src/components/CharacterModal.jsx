import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import axios from "axios";

export default function CharacterModal({ character, onClose }) {
  const [homeworld, setHomeworld] = useState(null);

  useEffect(() => {
    const fetchHomeworld = async () => {
      try {
        const res = await axios.get(character.homeworld);
        setHomeworld(res.data);
      } catch (err) {
        setHomeworld(null);
      }
    };
    fetchHomeworld();
  }, [character.homeworld]);

  if (!character) return null;

  const formattedDate = new Date(character.created).toLocaleDateString("en-GB"); 
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 overflow-y-auto max-h-[90vh]"
      >
       
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition"
        >
          <X size={22} />
        </button>

   
        <div className="text-center mb-6">
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            {character.name}
          </h2>
          <p className="text-sm text-gray-500">
            Birth Year: {character.birth_year}
          </p>
        </div>


        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <InfoBox label="Height" value={`${(character.height / 100).toFixed(2)} m`} />
          <InfoBox label="Mass" value={`${character.mass} kg`} />
          <InfoBox label="Films" value={character.films?.length || 0} />
          <InfoBox label="Date Added" value={formattedDate} />
        </div>

        
        {homeworld && (
          <div className="mt-4 bg-gray-50 rounded-xl p-5 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
               Homeworld Details
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <HomeInfo label="Name" value={homeworld.name} />
              <HomeInfo label="Terrain" value={homeworld.terrain} />
              <HomeInfo label="Climate" value={homeworld.climate} />
              <HomeInfo label="Population" value={homeworld.population} />
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}


function InfoBox({ label, value }) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 text-center">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-semibold text-gray-800">{value || "—"}</p>
    </div>
  );
}

function HomeInfo({ label, value }) {
  return (
    <div className="bg-white p-3 rounded-lg shadow-sm border text-center">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium text-gray-700">{value || "—"}</p>
    </div>
  );
}
