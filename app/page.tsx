"use client"

import { useState } from "react"
import { DataProvider } from "@/lib/data-context"
import { CompanyDashboard } from "@/components/company-dashboard"
import { ApplicantPortal } from "@/components/applicant-portal"
import { LandingPage } from "@/components/landing-page"

export default function App() {
  const [selectedRole, setSelectedRole] = useState<"company" | "applicant" | null>(null)

  return (
    <DataProvider>
      {selectedRole === null && <LandingPage onSelectRole={setSelectedRole} />}
      {selectedRole === "company" && <CompanyDashboard onBack={() => setSelectedRole(null)} />}
      {selectedRole === "applicant" && <ApplicantPortal onBack={() => setSelectedRole(null)} />}
    </DataProvider>
  )
}
