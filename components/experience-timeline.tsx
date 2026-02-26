"use client"

import { motion } from "framer-motion"
import { BriefcaseIcon, CalendarIcon, MapPinIcon } from "lucide-react"

const experiences = [
  // {
  //   title: "AI/ML Developer (Final Year Project)",
  //   company: "",
  //   location: "",
  //   period: "08/2023 – 12/2024",
  //   description: [
  //     "Natural Language to SQL Query Generation Using LLaMA Model",
  //     "Designed and implemented a system that generates SQL queries from natural language inputs using LLaMA fine-tuning.",
  //     "Curated and processed a dataset of 5 relational databases to train the model for query generation.",
  //     "Enhanced query generation for moderate SQL complexity, including JOIN operations and multi-table queries.",
  //     "Applied Python, Machine Learning, and SQL to deliver accurate results with improved system performance.",
  //     "Demonstrated practical knowledge of NLP, AI model fine-tuning, and relational databases.",
  //   ],
  // },
  {
    title: "Junior Backend Developer",
    company: "DIGITALLY PRIME",
    location: "Karachi",
    period: "02/2025 – Present",
    description: [
      "Developed and maintained backend APIs for mobile applications like Fitness Tracker, Xhunt, and Streetbite",
      "Designed and optimized RESTful APIs for seamless frontend integration.",
      "Implemented Brevo APIs for email automation and notifications.",
      "Worked with Firebase for real-time database management and authentication.",
      "Built scalable and secure backend systems using Node.js (AdonisJS)",
      "Collaborated with frontend developers to enhance performance and user experience.",
      "Debugged and optimized backend services for efficiency and reliability.",
    ],
  },
  {
    title: "Python Intern",
    company: "CODSOFT",
    location: "Kolkata, India (Remote)",
    period: "10/09/2023 – 10/10/2023",
    description: [
      "Developed and implemented Python-based projects",
      "Demonstrated proficiency in Python programming by creating modular and reusable code for all projects.",
      "Maintained a GitHub repository to document and showcase the completed tasks and their implementation details.",
      "Collaborated remotely to meet deadlines, demonstrating time management and self-discipline",
    ],
  },
]

const ExperienceTimeline = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">Experience</h2>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-0"
              >
                <div className="md:grid md:grid-cols-12 md:gap-4">
                  {/* Timeline line */}
                  <div className="hidden md:block md:col-span-4 relative">
                    <div className="h-full w-px bg-border absolute right-4 top-0"></div>
                    <div className="flex items-center justify-end h-8">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary relative z-10">
                        <BriefcaseIcon className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="pr-12 text-right">
                      <div className="flex items-center justify-end text-sm text-muted-foreground mb-1">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        <span>{exp.period}</span>
                      </div>
                      {exp.location && (
                        <div className="flex items-center justify-end text-sm text-muted-foreground">
                          <MapPinIcon className="h-3 w-3 mr-1" />
                          <span>{exp.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mobile timeline dot */}
                  <div className="absolute left-0 top-0 md:hidden">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <BriefcaseIcon className="h-3 w-3" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-8 md:pl-8">
                    <div className="mb-2">
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      {exp.company && <p className="text-muted-foreground">{exp.company}</p>}
                    </div>

                    {/* Mobile date and location */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3 md:hidden">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        <span>{exp.period}</span>
                      </div>
                      {exp.location && (
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPinIcon className="h-3 w-3 mr-1" />
                          <span>{exp.location}</span>
                        </div>
                      )}
                    </div>

                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                      {exp.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceTimeline

