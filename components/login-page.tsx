"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"

interface LoginPageProps {
  onSuccess: () => void
}

export function LoginPage({ onSuccess }: LoginPageProps) {
  const { login, signup } = useAuth() // Moved useAuth hook to the top level
  const [role, setRole] = useState<"company" | "applicant">("company")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    const success = login(email, password, role)
    if (success) {
      onSuccess()
    } else {
      setError("Invalid email or password")
    }
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password || !name) {
      setError("Please fill in all fields")
      return
    }

    const success = signup(email, password, name, role) // Directly used signup from useAuth
    if (success) {
      onSuccess()
    } else {
      setError("Signup failed")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
          <h1 className="text-3xl font-bold text-foreground mb-2">InternMatch</h1>
          <p className="text-muted-foreground mb-8">Connect talent with opportunity</p>

          <div className="space-y-4 mb-6">
            <button
              onClick={() => setRole("company")}
              className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                role === "company"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              I'm a Company
            </button>
            <button
              onClick={() => setRole("applicant")}
              className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                role === "applicant"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              I'm an Applicant
            </button>
          </div>

          <form onSubmit={isSignup ? handleSignup : handleSubmit} className="space-y-4">
            {isSignup && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="••••••••"
              />
            </div>

            {error && <div className="text-destructive text-sm">{error}</div>}

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              {isSignup ? "Sign Up" : "Log In"}
            </button>
          </form>

          <button
            onClick={() => {
              setIsSignup(!isSignup)
              setError("")
            }}
            className="w-full mt-4 text-primary text-sm hover:underline"
          >
            {isSignup ? "Already have an account? Log in" : "Don't have an account? Sign up"}
          </button>
        </div>
      </div>
    </div>
  )
}
