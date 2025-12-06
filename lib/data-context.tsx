"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Internship, Application, Message } from "./types"

interface DataContextType {
  internships: Record<string, Internship>
  applications: Record<string, Application>
  messages: Message[]
  addInternship: (internship: Internship) => void
  addApplication: (application: Application) => void
  addMessage: (message: Message) => void
  getCompanyInternships: (companyId: string) => Internship[]
  getApplicantApplications: (applicantId: string) => Application[]
  getApplicationsByInternship: (internshipId: string) => Application[]
  getConversation: (userId1: string, userId2: string) => Message[]
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [internships, setInternships] = useState<Record<string, Internship>>({})
  const [applications, setApplications] = useState<Record<string, Application>>({})
  const [messages, setMessages] = useState<Message[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("internships")
    if (saved) setInternships(JSON.parse(saved))
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem("applications")
    if (saved) setApplications(JSON.parse(saved))
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem("messages")
    if (saved) setMessages(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem("internships", JSON.stringify(internships))
  }, [internships])

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications))
  }, [applications])

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages))
  }, [messages])

  const addInternship = (internship: Internship) => {
    setInternships((prev) => ({ ...prev, [internship.id]: internship }))
  }

  const addApplication = (application: Application) => {
    setApplications((prev) => ({ ...prev, [application.id]: application }))
  }

  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message])
  }

  const getCompanyInternships = (companyId: string) => {
    return Object.values(internships).filter((i) => i.companyId === companyId)
  }

  const getApplicantApplications = (applicantId: string) => {
    return Object.values(applications).filter((a) => a.applicantId === applicantId)
  }

  const getApplicationsByInternship = (internshipId: string) => {
    return Object.values(applications).filter((a) => a.internshipId === internshipId)
  }

  const getConversation = (userId1: string, userId2: string) => {
    return messages.filter(
      (m) =>
        (m.senderId === userId1 && m.recipientId === userId2) || (m.senderId === userId2 && m.recipientId === userId1),
    )
  }

  return (
    <DataContext.Provider
      value={{
        internships,
        applications,
        messages,
        addInternship,
        addApplication,
        addMessage,
        getCompanyInternships,
        getApplicantApplications,
        getApplicationsByInternship,
        getConversation,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within DataProvider")
  }
  return context
}
