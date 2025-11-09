import { useAuth } from "../auth/AuthContext";
import { LogOut } from "lucide-react";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-black text-red-400 py-4 shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4">
        
        <h1 className="text-2xl font-bold tracking-widest text-center w-full">
          Star Wars Character App
        </h1>

       
        {user && (
          <button
            onClick={logout}
            className="absolute right-6 top-4 flex items-center gap-2 text-sm bg-red-500 text-white px-3 py-1.5 rounded-md hover:bg-red-600 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
