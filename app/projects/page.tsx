import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ProjectsPage() {
  const projects = [
    {
      title: "Natural Language to SQL Query Generation",
      description:
        "Designed and implemented a system that generates SQL queries from natural language inputs using LLaMA fine-tuning. Curated and processed a dataset of 5 relational databases to train the model for query generation.",
      tags: ["Python", "Machine Learning", "SQL", "NLP", "LLaMA"],
      period: "08/2023 – 12/2024",
      type: "Final Year Project",
    },
    {
      title: "Python Projects Portfolio",
      description:
        "Developed various Python-based projects showcasing proficiency in Python programming by creating modular and reusable code. Maintained a GitHub repository to document and showcase the completed tasks and their implementation details.",
      tags: ["Python", "GitHub", "Software Development"],
      period: "10/2023 – 11/2023",
      type: "Internship Project",
    },
    {
      title: "Data Analysis Dashboard",
      description:
        "Created interactive data visualization dashboards using Power BI to analyze and present complex datasets in an intuitive manner.",
      tags: ["Power BI", "Data Analysis", "Visualization"],
      period: "03/2023 – 05/2023",
      type: "Academic Project",
    },
  ]

  return (
    <main className="min-h-screen py-12">
      <div className="container px-4 mx-auto">
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-1">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Projects</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Here are some of the key projects I've worked on throughout my academic and professional journey.
          </p>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden transition-all hover:shadow-md">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-2xl">{project.title}</CardTitle>
                    <Badge variant="outline">{project.type}</Badge>
                  </div>
                  <CardDescription>{project.period}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
                <CardFooter>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

