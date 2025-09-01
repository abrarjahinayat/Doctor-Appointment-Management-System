"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export function useAuthGuard(role?: "PATIENT" | "DOCTOR") {
  const router = useRouter();
  const user = useStore((s) => s.user);

  useEffect(() => {
    if (!user) router.push("/login");
    if (role && user?.role !== role) router.push("/");
  }, [user, router, role]);
}
