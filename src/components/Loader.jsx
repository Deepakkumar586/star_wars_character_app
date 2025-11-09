export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-2 text-gray-600 font-medium">Loading...</p>
    </div>
  );
}
