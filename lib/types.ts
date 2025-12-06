export type UserRole = "company" | "applicant"

export interface Company {
  id: string
  name: string
  email: string
  password: string
  logo?: string
  description?: string
  createdAt: Date
}

export interface Applicant {
  id: string
  name: string
  email: string
  password: string
  skills: string[]
  education: string[]
  cvUrl?: string
  cvText?: string
  createdAt: Date
}

export interface Internship {
  id: string
  companyId: string
  title: string
  description: string
  requiredSkills: string[]
  requiredEducation: string[]
  createdAt: Date
}

export interface Application {
  id: string
  internshipId: string
  applicantId: string
  matchScore: number
  createdAt: Date
}

export interface Message {
  id: string
  senderId: string
  senderRole: UserRole
  recipientId: string
  recipientRole: UserRole
  content: string
  createdAt: Date
}

export interface AuthUser {
  id: string
  role: UserRole
  email: string
}
