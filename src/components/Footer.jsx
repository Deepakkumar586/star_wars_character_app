export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-4 text-center text-sm mt-auto">
      <p className="text-gray-400">
        © {new Date().getFullYear()} <span className="font-semibold text-white">Star Wars Character App</span> — Made with ❤️ by <span className="text-yellow-400">Deepak Kumar</span>
      </p>
    </footer>
  );
}
