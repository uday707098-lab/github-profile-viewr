import { useState } from "react";

function ProfileCard({ user }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6 flex flex-col items-center gap-3">
      <img src={user.avatar_url} alt="avatar" className="w-24 h-24 rounded-full border-4 border-blue-400" />
      <h2 className="text-2xl font-bold">{user.name || user.login}</h2>
      <p className="text-gray-500 text-center">{user.bio || "No bio available"}</p>
      <div className="flex gap-6 mt-2">
        <div className="text-center"><p className="font-bold text-blue-500">{user.followers}</p><p className="text-sm text-gray-500">Followers</p></div>
        <div className="text-center"><p className="font-bold text-blue-500">{user.following}</p><p className="text-sm text-gray-500">Following</p></div>
        <div className="text-center"><p className="font-bold text-blue-500">{user.public_repos}</p><p className="text-sm text-gray-500">Repos</p></div>
      </div>
      <a href={user.html_url} target="_blank" rel="noreferrer" className="mt-2 text-blue-500 underline">View on GitHub</a>
    </div>
  );
}

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!username) return;
    setLoading(true);
    setError("");
    setUser(null);
    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError("User not found. Please try another username.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">GitHub Profile Viewer</h1>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="border-2 border-blue-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold"
        >
          Search
        </button>
      </div>
      {loading && <p className="mt-6 text-blue-500 text-lg">Loading...</p>}
      {error && <p className="mt-6 text-red-500 text-lg">{error}</p>}
      {user && <ProfileCard user={user} />}
    </div>
  );
}

export default App;