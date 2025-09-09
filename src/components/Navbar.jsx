export default function Navbar({ onLogout }) {
  return (
    <nav className="bg-blue-600 p-4 flex justify-between text-white">
      <h1 className="text-xl font-bold">📚 Library Management</h1>
      <button 
        onClick={onLogout} 
        className="bg-red-500 px-4 py-2 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </nav>
  );
}
