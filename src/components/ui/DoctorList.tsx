"use client";
import { useState } from "react";
import BookModal from "./BookModal";
import Pagination from "./Pagination";

const doctors = [
  { id: 1, name: "Dr. Sarah Ahmed", specialty: "Cardiology" },
  { id: 2, name: "Dr. Tanvir Hossain", specialty: "Dermatology" },
  { id: 3, name: "Dr. Anika Rahman", specialty: "Pediatrics" },
  { id: 4, name: "Dr. Rahim Ullah", specialty: "Orthopedics" },
  { id: 5, name: "Dr. Sumaiya Khatun", specialty: "Neurology" },
];

export default function DoctorList() {
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 3;

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const startIndex = (currentPage - 1) * doctorsPerPage;
  const paginatedDoctors = filteredDoctors.slice(
    startIndex,
    startIndex + doctorsPerPage
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search doctor by name or specialty..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        className="border rounded px-4 py-2 mb-4 w-full"
      />

      <div className="space-y-4">
        {paginatedDoctors.map((doc) => (
          <div
            key={doc.id}
            className="border p-4 rounded-lg flex justify-between items-center"
          >
            <div>
              <p className="font-bold">{doc.name}</p>
              <p className="text-sm text-gray-600">{doc.specialty}</p>
            </div>
            <button
              onClick={() => setSelectedDoctor(doc)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Book
            </button>
          </div>
        ))}

        {paginatedDoctors.length === 0 && (
          <p className="text-gray-500">No doctors found.</p>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(filteredDoctors.length / doctorsPerPage)}
        onPageChange={setCurrentPage}
      />

      {selectedDoctor && (
        <BookModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      )}
    </div>
  );
}
