"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { AuthUser, Company, Applicant } from "./types"

interface AuthContextType {
  user: AuthUser | null
  companies: Record<string, Company>
  applicants: Record<string, Applicant>
  login: (email: string, password: string, role: "company" | "applicant") => boolean
  signup: (email: string, password: string, name: string, role: "company" | "applicant") => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [companies, setCompanies] = useState<Record<string, Company>>({})
  const [applicants, setApplicants] = useState<Record<string, Applicant>>({})

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    const savedCompanies = localStorage.getItem("companies")
    const savedApplicants = localStorage.getItem("applicants")

    if (savedUser) setUser(JSON.parse(savedUser))
    if (savedCompanies) setCompanies(JSON.parse(savedCompanies))
    if (savedApplicants) setApplicants(JSON.parse(savedApplicants))
  }, [])

  useEffect(() => {
    localStorage.setItem("companies", JSON.stringify(companies))
  }, [companies])

  useEffect(() => {
    localStorage.setItem("applicants", JSON.stringify(applicants))
  }, [applicants])

  useEffect(() => {
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user))
    }
  }, [user])

  const login = (email: string, password: string, role: "company" | "applicant") => {
    if (role === "company") {
      const company = Object.values(companies).find((c) => c.email === email && c.password === password)
      if (company) {
        setUser({ id: company.id, role: "company", email: company.email })
        return true
      }
    } else {
      const applicant = Object.values(applicants).find((a) => a.email === email && a.password === password)
      if (applicant) {
        setUser({ id: applicant.id, role: "applicant", email: applicant.email })
        return true
      }
    }
    return false
  }

  const signup = (email: string, password: string, name: string, role: "company" | "applicant") => {
    if (role === "company") {
      const id = `company_${Date.now()}`
      const newCompany: Company = {
        id,
        name,
        email,
        password,
        createdAt: new Date(),
      }
      setCompanies((prev) => ({ ...prev, [id]: newCompany }))
      setUser({ id, role: "company", email })
      return true
    } else {
      const id = `applicant_${Date.now()}`
      const newApplicant: Applicant = {
        id,
        name,
        email,
        password,
        skills: [],
        education: [],
        createdAt: new Date(),
      }
      setApplicants((prev) => ({ ...prev, [id]: newApplicant }))
      setUser({ id, role: "applicant", email })
      return true
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }

  return (
    <AuthContext.Provider value={{ user, companies, applicants, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
