"use client";

export default function BookModal({ doctor, onClose }: { doctor: any; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-96">
        <h3 className="text-lg font-bold mb-4">Book Appointment</h3>
        <p>Doctor: {doctor.name}</p>
        <p>Specialty: {doctor.specialty}</p>
        <input type="date" className="border rounded px-3 py-2 w-full my-2" />
        <input type="time" className="border rounded px-3 py-2 w-full mb-4" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded mr-2">Confirm</button>
        <button onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
      </div>
    </div>
  );
}
