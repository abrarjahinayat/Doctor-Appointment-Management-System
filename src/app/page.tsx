export default function Home() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Hospital System</h1>
      <p className="mb-6">Login to book appointments with doctors.</p>
      <a
        href="/login"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >
        Login
      </a>
    </div>
  )
}
