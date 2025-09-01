"use client";
import DoctorList from "@/components/ui/DoctorList";
import { useAuthGuard } from "@/hooks/useAuthGuard";

export default function PatientDashboard() {
  useAuthGuard("PATIENT");

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Find a Doctor</h1>
      <DoctorList />
    </main>
  );
}
