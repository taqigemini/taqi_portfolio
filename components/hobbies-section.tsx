"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Music, Gamepad2, Tv, ClubIcon as Football, Film, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const animes = [
  {
    title: "Berserk",
    description:
      "The series follows Guts, a skilled mercenary warrior who gets entangled with the Band of the Hawk, a mercenary group, and its ambitious leader, Griffith.",
    rating: 9.5,
    icon: <Film className="h-5 w-5" />,
    image: "/berserk.jpg",
  },
  {
    title: "Bleach",
    description:
      "Ichigo Kurosaki, a teenager with the ability to see and interact with spirits, finds his life dramatically altered when he and his family are attacked by a Hollow, a malevolent spirit. ",
    rating: 9.2,
    icon: <Film className="h-5 w-5" />,
    image: "/bleach.png",
  },
  {
    title: "Attack On Titan",
    description:
      " The story follows Eren Yeager, who vows to exterminate the Titans after they bring about the destruction of his hometown and the death of his mother.",
    rating: 9.3,
    icon: <Film className="h-5 w-5" />,
    image: "/aot.jpg",
  },
  {
    title: "Jujutsu Kaisen",
    description:
      "A boy swallows a cursed talisman - the finger of a demon - and becomes cursed himself. He enters a shaman school to be able to locate the demon's other body parts and thus exorcise himself.",
    rating: 9.0,
    icon: <Film className="h-5 w-5" />,
    image: "/jjk.jpg",
  },
]

const hobbies = [
  {
    title: "Music",
    description: "Enjoying various genres of music, from classical to contemporary pop and rock.",
    icon: <Music className="h-5 w-5" />,
    image: "/weeknd.jpg",
  },
  {
    title: "Video Games",
    description: "Playing strategy and adventure games that challenge problem-solving skills.",
    icon: <Gamepad2 className="h-5 w-5" />,
    image: "/re.jpg",
  },
  {
    title: "Football",
    description: "Playing and watching football matches, following major leagues and tournaments.",
    icon: <Football className="h-5 w-5" />,
    image: "/football.jpg",
  },
  {
    title: "TV Shows",
    description: "Watching thought-provoking series and documentaries across different streaming platforms.",
    icon: <Tv className="h-5 w-5" />,
    image: "/bb.jpg",
  },
]

const HobbiesSection = () => {
  const [activeTab, setActiveTab] = useState("hobbies")

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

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
          <h2 className="text-3xl font-bold mb-10 text-center">Hobbies & Interests</h2>

          <Tabs defaultValue="hobbies" className="w-full" onValueChange={setActiveTab}>
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="hobbies">Hobbies</TabsTrigger>
                <TabsTrigger value="anime">Anime</TabsTrigger>
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              <TabsContent key="hobbies" value="hobbies" className="mt-0">
                <motion.div
                  key="hobbies"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {hobbies.map((hobby, index) => (
                    <motion.div
                      key={hobby.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="h-full"
                    >
                      <Card className="h-full overflow-hidden">
                        <motion.div
                          variants={imageVariants}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                          className="relative w-full h-80"
                        >
                          <Image
                            src={hobby.image || "/placeholder.svg"}
                            alt={hobby.title}
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                        </motion.div>
                        <CardHeader className="flex flex-row items-center gap-4">
                          <div className="bg-primary/10 p-2 rounded-full text-primary">{hobby.icon}</div>
                          <div>
                            <CardTitle>{hobby.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription>{hobby.description}</CardDescription>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>

              <TabsContent key="anime" value="anime" className="mt-0">
                <motion.div
                  key="anime"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {animes.map((anime, index) => (
                    <motion.div
                      key={anime.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="h-full"
                    >
                      <Card className="h-full overflow-hidden">
                        <motion.div
                          variants={imageVariants}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                          className="relative w-full h-80"
                        >
                          <Image
                            src={anime.image || "/placeholder.svg"}
                            alt={anime.title}
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                        </motion.div>
                        <CardHeader className="flex flex-row items-center gap-4">
                          <div className="bg-primary/10 p-2 rounded-full text-primary">{anime.icon}</div>
                          <div>
                            <CardTitle>{anime.title}</CardTitle>
                            <div className="flex items-center mt-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <span className="ml-1 text-sm">{anime.rating}/10</span>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription>{anime.description}</CardDescription>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>
    </section>
  )
}

export default HobbiesSection

