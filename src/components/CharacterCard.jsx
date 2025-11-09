import React from "react";

export default function CharacterCard({ character, onClick }) {
  const randomId = Math.floor(Math.random() * 1000);
  const randomImg = `https://picsum.photos/400/300?random=${randomId}`;

  return (
    <div
      onClick={onClick}
      className="relative cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group bg-white border border-gray-100"
    >
      
      <img
        src={randomImg}
        alt={character.name}
        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        onError={(e) => {
          e.target.src = "https://placehold.co/400x300?text=Star+Wars";
        }}
      />

     
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent   transition-opacity duration-500 flex items-end">
        <div className="p-5 text-left text-white">
          <h2 className="text-lg font-semibold">{character.name}</h2>
          <p className="text-sm opacity-90">Height: {character.height} cm</p>
          <p className="text-sm opacity-90">Birth Year: {character.birth_year}</p>
        </div>
      </div>
    </div>
  );
}
