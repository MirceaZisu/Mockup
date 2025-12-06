"use client"

import type React from "react"
import { useState } from "react"
import { useData } from "@/lib/data-context"
import { MessagingPanel } from "./messaging-panel"
import type { Internship, Application } from "@/lib/types"

interface CompanyDashboardProps {
  onBack?: () => void
}

const mockCompanyId = "company_demo"
const mockCompanyName = "TechCorp Inc"

export function CompanyDashboard({ onBack }: CompanyDashboardProps) {
  const { internships, applications, addInternship } = useData()
  const [showNewInternship, setShowNewInternship] = useState(false)
  const [activeTab, setActiveTab] = useState<"internships" | "applicants" | "messages">("internships")
  const [selectedApplicant, setSelectedApplicant] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requiredSkills: "",
    requiredEducation: "",
  })

  const companyInternships = Object.values(internships).filter((i) => i.companyId === mockCompanyId)

  const handleCreateInternship = (e: React.FormEvent) => {
    e.preventDefault()

    const newInternship: Internship = {
      id: `internship_${Date.now()}`,
      companyId: mockCompanyId,
      title: formData.title,
      description: formData.description,
      requiredSkills: formData.requiredSkills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      requiredEducation: formData.requiredEducation
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean),
      createdAt: new Date(),
    }

    addInternship(newInternship)

    setFormData({
      title: "",
      description: "",
      requiredSkills: "",
      requiredEducation: "",
    })
    setShowNewInternship(false)
  }

  const companyApplications: Record<string, Application[]> = {}
  companyInternships.forEach((internship) => {
    const internshipApps = Object.values(applications).filter((app) => app.internshipId === internship.id)
    companyApplications[internship.id] = internshipApps
  })

  const totalApplications = Object.values(companyApplications).reduce((sum, apps) => sum + apps.length, 0)
  const avgMatchScore =
    totalApplications > 0
      ? Math.round(
          Object.values(companyApplications)
            .flat()
            .reduce((sum, app) => sum + app.matchScore, 0) / totalApplications,
        )
      : 0

  const uniqueApplicants = Array.from(
    new Set(
      Object.values(companyApplications)
        .flat()
        .map((app) => app.applicantId),
    ),
  ).map((applicantId) => {
    const applicantApps = Object.values(companyApplications)
      .flat()
      .filter((app) => app.applicantId === applicantId)
    const avgScore = Math.round(applicantApps.reduce((sum, app) => sum + app.matchScore, 0) / applicantApps.length)
    return { applicantId, avgScore, applicationCount: applicantApps.length }
  })

  uniqueApplicants.sort((a, b) => b.avgScore - a.avgScore)

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">InternMatch</h1>
            <p className="text-muted-foreground text-sm">{mockCompanyName}</p>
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
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Active Internships</p>
            <p className="text-3xl font-bold text-foreground">{companyInternships.length}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Total Applications</p>
            <p className="text-3xl font-bold text-foreground">{totalApplications}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Avg Match Score</p>
            <p className="text-3xl font-bold text-primary">{avgMatchScore}%</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-border">
          <button
            onClick={() => setActiveTab("internships")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "internships"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Internships
          </button>
          <button
            onClick={() => setActiveTab("applicants")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "applicants"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Applicants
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

        {/* Internships Tab */}
        {activeTab === "internships" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Your Internships</h2>
              <button
                onClick={() => setShowNewInternship(!showNewInternship)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                {showNewInternship ? "Cancel" : "New Internship"}
              </button>
            </div>

            {showNewInternship && (
              <div className="bg-card border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Create New Internship</h3>
                <form onSubmit={handleCreateInternship} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., Frontend Engineer Intern"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Describe the internship..."
                      required
                      rows={4}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Required Skills (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={formData.requiredSkills}
                      onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., React, TypeScript, CSS"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Required Education (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={formData.requiredEducation}
                      onChange={(e) => setFormData({ ...formData, requiredEducation: e.target.value })}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., Computer Science, Bachelor"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                  >
                    Create Internship
                  </button>
                </form>
              </div>
            )}

            {companyInternships.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                No internships posted yet. Create your first one!
              </div>
            ) : (
              <div className="space-y-4">
                {companyInternships.map((internship) => {
                  const internshipApps = companyApplications[internship.id] || []
                  return (
                    <div key={internship.id} className="bg-card border border-border rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{internship.title}</h3>
                          <p className="text-muted-foreground text-sm">{internship.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{internshipApps.length}</p>
                          <p className="text-muted-foreground text-sm">Applications</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Required Skills:</h4>
                        <div className="flex flex-wrap gap-2">
                          {internship.requiredSkills.map((skill) => (
                            <span key={skill} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-2">Required Education:</h4>
                        <div className="flex flex-wrap gap-2">
                          {internship.requiredEducation.map((edu) => (
                            <span key={edu} className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm">
                              {edu}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}

        {/* Applicants Tab */}
        {activeTab === "applicants" && (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-4">Applicants (Sorted by Match Quality)</h2>
            {uniqueApplicants.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                No applications yet. Share your internships to start receiving applications!
              </div>
            ) : (
              <div className="space-y-3">
                {uniqueApplicants.map(({ applicantId, avgScore, applicationCount }) => (
                  <button
                    key={applicantId}
                    onClick={() => {
                      setSelectedApplicant(applicantId)
                      setActiveTab("messages")
                    }}
                    className="w-full bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">{applicantId}</p>
                        <p className="text-sm text-muted-foreground">{applicationCount} application(s)</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{avgScore}%</p>
                        <p className="text-muted-foreground text-sm">Match Score</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* Messages Tab */}
        {activeTab === "messages" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <h2 className="text-lg font-bold text-foreground mb-4">Applicants</h2>
              <div className="space-y-2">
                {uniqueApplicants.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No applicants yet</p>
                ) : (
                  uniqueApplicants.map(({ applicantId, avgScore }) => (
                    <button
                      key={applicantId}
                      onClick={() => setSelectedApplicant(applicantId)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedApplicant === applicantId
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      <p className="font-medium text-sm">{applicantId}</p>
                      <p className="text-xs opacity-70">{avgScore}% match</p>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-3">
              {selectedApplicant ? (
                <MessagingPanel
                  recipientId={selectedApplicant}
                  recipientName={selectedApplicant}
                  recipientRole="applicant"
                />
              ) : (
                <div className="bg-card border border-border rounded-lg p-6 h-full flex items-center justify-center text-muted-foreground">
                  Select an applicant to start messaging
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
