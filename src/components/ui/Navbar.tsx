import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Hospital System</h1>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/patient/dashboard">Doctors</Link>
        <Link href="/login">Login</Link>
      </div>
    </nav>
  )
}
