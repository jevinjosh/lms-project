export default function Navbar() {
  return (
    <nav className="w-full bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold">MyApp</h1>
      <ul className="flex space-x-6">
        <li><a href="/" className="hover:text-gray-400">Home</a></li>
        <li><a href="/dashboard" className="hover:text-gray-400">Dashboard</a></li>
        <li><a href="/login" className="hover:text-gray-400">Login</a></li>
      </ul>
    </nav>
  );
}
