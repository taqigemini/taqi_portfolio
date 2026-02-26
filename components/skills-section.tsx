"use client"

import { motion } from "framer-motion"
import { Database, Code, LineChart, GitBranch, BarChart3, Users, MessageSquare, Brain, Briefcase } from "lucide-react"

const skills = [
  { name: "Python", icon: <Code className="h-6 w-6" />, level: 90 },
  { name: "SQL", icon: <Database className="h-6 w-6" />, level: 85 },
  { name: "Machine Learning", icon: <Brain className="h-6 w-6" />, level: 80 },
  { name: "Git", icon: <GitBranch className="h-6 w-6" />, level: 75 },
  { name: "Power BI", icon: <BarChart3 className="h-6 w-6" />, level: 70 },
  { name: "Leadership", icon: <Users className="h-6 w-6" />, level: 85 },
  { name: "Communication", icon: <MessageSquare className="h-6 w-6" />, level: 80 },
  { name: "Critical Thinking", icon: <LineChart className="h-6 w-6" />, level: 85 },
  { name: "Team Collaboration", icon: <Briefcase className="h-6 w-6" />, level: 90 },
]

const SkillsSection = () => {
  return (
    <section className="py-16">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-4"
              >
                <div className="bg-primary/10 p-3 rounded-full text-primary">{skill.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-primary/80 to-primary rounded-full"
                    />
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

export default SkillsSection

