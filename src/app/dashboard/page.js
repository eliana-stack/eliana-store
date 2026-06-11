"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/sign-in");
    }
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Eli's Admin Dashboard
      </h1>
    </div>
  );
}