"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useData } from "@/lib/data-context"
import { parseCV, calculateMatchScore } from "@/lib/cv-parser"
import { MessagingPanel } from "./messaging-panel"
import type { Application } from "@/lib/types"

interface ApplicantPortalProps {
  onBack: () => void
}

export function ApplicantPortal({ onBack }: ApplicantPortalProps) {
  const mockApplicantId = "applicant_demo"
  const mockApplicantName = "Sample Applicant"
  const mockApplicantEmail = "applicant@email.com"

  const { internships, addApplication, applications, addMessage, getConversation } = useData()
  const [showCVUpload, setShowCVUpload] = useState(false)
  const [activeTab, setActiveTab] = useState<"opportunities" | "applications" | "messages">("opportunities")
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null)
  const [applicantProfile, setApplicantProfile] = useState({
    name: mockApplicantName,
    email: mockApplicantEmail,
    skills: [] as string[],
    education: [] as string[],
    cvUrl: "",
    cvText: "",
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleCVUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result as string
      const { skills, education } = parseCV(text)

      // Update applicant profile
      const updatedProfile = {
        ...applicantProfile,
        skills,
        education,
        cvUrl: file.name,
        cvText: text,
      }

      setApplicantProfile(updatedProfile)
      setShowCVUpload(false)
    }

    reader.readAsText(file)
  }

  const handleApply = (internshipId: string) => {
    const internship = internships[internshipId]
    if (!internship) return

    const matchScore = calculateMatchScore(
      applicantProfile.skills,
      internship.requiredSkills,
      applicantProfile.education,
      internship.requiredEducation,
    )

    const newApplication: Application = {
      id: `application_${Date.now()}`,
      internshipId,
      applicantId: mockApplicantId,
      matchScore,
      createdAt: new Date(),
    }

    addApplication(newApplication)
  }

  const applicantApplications = Object.values(applications).filter((app) => app.applicantId === mockApplicantId)
  const appliedInternshipIds = new Set(applicantApplications.map((app) => app.internshipId))
  const availableInternships = Object.values(internships).filter((i) => !appliedInternshipIds.has(i.id))

  // Mock company data
  const mockCompanies: Record<string, { name: string; email: string }> = {
    company_demo: { name: "TechCorp Inc", email: "careers@techcorp.com" },
  }

  const companiesWithApplications = Array.from(
    new Set(applicantApplications.map((app) => internships[app.internshipId]?.companyId).filter(Boolean)),
  )

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">InternMatch</h1>
            <p className="text-muted-foreground text-sm">{applicantProfile.name}</p>
          </div>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4">
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Your Profile</h2>
            <button
              onClick={() => setShowCVUpload(!showCVUpload)}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
            >
              {applicantProfile.cvUrl ? "Update CV" : "Upload CV"}
            </button>
          </div>

          {showCVUpload && (
            <div className="mb-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleCVUpload}
                accept=".pdf,.txt,.doc,.docx"
                className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
            </div>
          )}

          {applicantProfile.cvUrl && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">CV: {applicantProfile.cvUrl}</h3>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Detected Skills:</h3>
                <div className="flex flex-wrap gap-2">
                  {applicantProfile.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Detected Education:</h3>
                <div className="flex flex-wrap gap-2">
                  {applicantProfile.education.map((edu) => (
                    <span key={edu} className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm">
                      {edu}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-4 mb-6 border-b border-border">
          <button
            onClick={() => setActiveTab("opportunities")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "opportunities"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Opportunities
          </button>
          <button
            onClick={() => setActiveTab("applications")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "applications"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            My Applications
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "messages"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Messages
          </button>
        </div>

        {activeTab === "opportunities" && (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-4">Available Internships</h2>
            {availableInternships.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                {applicantProfile.cvUrl
                  ? "No more internships available!"
                  : "Upload your CV to see matching internships"}
              </div>
            ) : (
              <div className="space-y-4">
                {availableInternships.map((internship) => {
                  const company = mockCompanies[internship.companyId] || {
                    name: internship.companyId,
                    email: "unknown@email.com",
                  }
                  let matchScore = 0

                  if (applicantProfile.cvUrl) {
                    matchScore = calculateMatchScore(
                      applicantProfile.skills,
                      internship.requiredSkills,
                      applicantProfile.education,
                      internship.requiredEducation,
                    )
                  }

                  return (
                    <div key={internship.id} className="bg-card border border-border rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{internship.title}</h3>
                          <p className="text-muted-foreground text-sm">{company.name}</p>
                        </div>
                        {applicantProfile.cvUrl && <div className="text-2xl font-bold text-primary">{matchScore}%</div>}
                      </div>

                      <p className="text-foreground mb-4">{internship.description}</p>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Required Skills:</h4>
                        <div className="flex flex-wrap gap-2">
                          {internship.requiredSkills.map((skill) => (
                            <span
                              key={skill}
                              className={`px-3 py-1 rounded-full text-sm ${
                                applicantProfile.skills.some((s) => s.includes(skill.toLowerCase()))
                                  ? "bg-green-500/20 text-green-700 dark:text-green-400"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => handleApply(internship.id)}
                        disabled={!applicantProfile.cvUrl}
                        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {applicantProfile.cvUrl ? "Apply" : "Upload CV to Apply"}
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}

        {activeTab === "applications" && (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-4">Your Applications</h2>
            {applicantApplications.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                You haven't applied to any internships yet
              </div>
            ) : (
              <div className="space-y-4">
                {applicantApplications.map((app) => {
                  const internship = internships[app.internshipId]
                  const company = mockCompanies[internship.companyId] || {
                    name: internship.companyId,
                    email: "unknown@email.com",
                  }
                  return (
                    <div key={app.id} className="bg-card border border-border rounded-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{internship.title}</h3>
                          <p className="text-muted-foreground text-sm">{company.name}</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">{app.matchScore}%</div>
                          <p className="text-muted-foreground text-sm text-right">Match Score</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}

        {activeTab === "messages" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <h2 className="text-lg font-bold text-foreground mb-4">Conversations</h2>
              <div className="space-y-2">
                {companiesWithApplications.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No conversations yet</p>
                ) : (
                  companiesWithApplications.map((companyId) => {
                    const company = mockCompanies[companyId] || { name: companyId, email: "unknown@email.com" }
                    return (
                      <button
                        key={companyId}
                        onClick={() => setSelectedCompany(companyId)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCompany === companyId
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-foreground hover:bg-muted"
                        }`}
                      >
                        <p className="font-medium text-sm">{company.name}</p>
                        <p className="text-xs opacity-70">{company.email}</p>
                      </button>
                    )
                  })
                )}
              </div>
            </div>

            <div className="lg:col-span-3">
              {selectedCompany && (
                <MessagingPanel
                  recipientId={selectedCompany}
                  recipientName={mockCompanies[selectedCompany]?.name || "Company"}
                  recipientRole="company"
                />
              )}
              {!selectedCompany && (
                <div className="bg-card border border-border rounded-lg p-6 h-full flex items-center justify-center text-muted-foreground">
                  Select a conversation to start messaging
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
