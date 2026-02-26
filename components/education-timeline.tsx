"use client"

import { motion } from "framer-motion"
import { GraduationCapIcon, CalendarIcon, MapPinIcon } from "lucide-react"

const education = [
  {
    degree: "BACHELORS OF SCIENCE IN SOFTWARE ENGINEERING",
    institution: "Usman Institute Of Technology (NED)",
    location: "Karachi, Pakistan",
    period: "2021 – 01/2025",
  },
  {
    degree: "INTERMEDIATE",
    institution: "Government Jauhar Degree College",
    location: "Karachi, Pakistan",
    period: "10/2018 – 06/2020",
  },
  {
    degree: "OLEVELS",
    institution: "Shahwilayat Public School",
    location: "Karachi, Pakistan",
    period: "08/2016 – 08/2018",
  },
]

const EducationTimeline = () => {
  return (
    <section className="py-16">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">Education</h2>
          <div className="space-y-12">
            {education.map((edu, index) => (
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
                        <GraduationCapIcon className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="pr-12 text-right">
                      <div className="flex items-center justify-end text-sm text-muted-foreground mb-1">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center justify-end text-sm text-muted-foreground">
                        <MapPinIcon className="h-3 w-3 mr-1" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile timeline dot */}
                  <div className="absolute left-0 top-0 md:hidden">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <GraduationCapIcon className="h-3 w-3" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-8 md:pl-8">
                    <div className="mb-2">
                      <h3 className="text-xl font-semibold">{edu.degree}</h3>
                      <p className="text-muted-foreground">{edu.institution}</p>
                    </div>

                    {/* Mobile date and location */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3 md:hidden">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPinIcon className="h-3 w-3 mr-1" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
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

export default EducationTimeline

