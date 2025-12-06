const SKILL_KEYWORDS = [
  "javascript",
  "typescript",
  "react",
  "vue",
  "angular",
  "node.js",
  "python",
  "java",
  "c++",
  "c#",
  "rust",
  "go",
  "sql",
  "mongodb",
  "postgresql",
  "firebase",
  "aws",
  "gcp",
  "azure",
  "docker",
  "kubernetes",
  "git",
  "html",
  "css",
  "tailwind",
  "figma",
]

const EDUCATION_KEYWORDS = [
  "bachelor",
  "masters",
  "diploma",
  "degree",
  "computer science",
  "engineering",
  "information technology",
  "software",
  "data science",
  "machine learning",
]

export function parseCV(text: string): { skills: string[]; education: string[] } {
  const lowerText = text.toLowerCase()

  const skills = SKILL_KEYWORDS.filter((skill) => lowerText.includes(skill))
  const education = EDUCATION_KEYWORDS.filter((edu) => lowerText.includes(edu))

  return {
    skills: [...new Set(skills)],
    education: [...new Set(education)],
  }
}

export function calculateMatchScore(
  applicantSkills: string[],
  requiredSkills: string[],
  applicantEducation: string[],
  requiredEducation: string[],
): number {
  const skillMatches = applicantSkills.filter((s) =>
    requiredSkills.some((rs) => rs.toLowerCase().includes(s) || s.includes(rs.toLowerCase())),
  ).length

  const educationMatches = applicantEducation.filter((e) =>
    requiredEducation.some((re) => re.toLowerCase().includes(e) || e.includes(re.toLowerCase())),
  ).length

  const skillScore = requiredSkills.length > 0 ? (skillMatches / requiredSkills.length) * 100 : 0
  const educationScore = requiredEducation.length > 0 ? (educationMatches / requiredEducation.length) * 100 : 0

  return Math.round((skillScore + educationScore) / 2)
}
