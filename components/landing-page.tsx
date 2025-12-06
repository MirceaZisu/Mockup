"use client"

interface LandingPageProps {
  onSelectRole: (role: "company" | "applicant") => void
}

export function LandingPage({ onSelectRole }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">InternMatch</h1>
          <p className="text-lg text-muted-foreground">
            Connect companies with the perfect intern candidates through intelligent CV matching
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => onSelectRole("company")}
            className="group bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors"
          >
            <div className="text-4xl mb-4">🏢</div>
            <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              For Companies
            </h2>
            <p className="text-muted-foreground mb-6">
              Post internships, review applications, and find the best candidates using AI-powered matching
            </p>
            <div className="space-y-2 text-sm text-left text-muted-foreground">
              <p>✓ Post internship positions</p>
              <p>✓ Review applicants by match quality</p>
              <p>✓ View detailed match scores</p>
              <p>✓ Message candidates directly</p>
            </div>
          </button>

          <button
            onClick={() => onSelectRole("applicant")}
            className="group bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors"
          >
            <div className="text-4xl mb-4">👤</div>
            <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              For Applicants
            </h2>
            <p className="text-muted-foreground mb-6">
              Upload your CV and discover internship opportunities perfectly matched to your skills
            </p>
            <div className="space-y-2 text-sm text-left text-muted-foreground">
              <p>✓ Upload and parse your CV</p>
              <p>✓ View personalized match scores</p>
              <p>✓ Apply to internships</p>
              <p>✓ Message companies directly</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
