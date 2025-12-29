import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";
import { Cpu, Server, Database, Cloud, Paintbrush, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Cpu,
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "PHP", "Java", "C++", "Kotlin", "Dart"],
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Server,
    title: "Frontend",
    skills: ["React", "Next.js", "Vue.js", "TailwindCSS", "SASS", "Three.js", "Vite", "Angular"],
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Wrench,
    title: "Backend",
    skills: ["Node.js", "NestJS", "Django", "Laravel", "WordPress", ".NET", "Express"],
    color: "text-pink-400",
    bgColor: "bg-pink-400/10",
  },
  {
    icon: Database,
    title: "Database",
    skills: ["MongoDB", "MySQL", "SQLite", "Firebase", "Supabase", "Prisma", "DynamoDB"],
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["AWS", "Google Cloud", "Vercel", "Cloudflare", "Firebase", "Oracle", "Docker"],
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
  {
    icon: Paintbrush,
    title: "Design Tools",
    skills: ["Figma", "Photoshop", "Illustrator", "Premiere Pro", "Blender", "Canva", "After Effects"],
    color: "text-rose-400",
    bgColor: "bg-rose-400/10",
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent" />
      
      <div className="container max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6"
          >
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Skills</span>
          </motion.div>
          
          <h2 className="section-title">Tech Arsenal</h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <GlassCard 
              key={category.title} 
              delay={categoryIndex * 0.1}
              className="group"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className={`p-3 rounded-xl ${category.bgColor} ${category.color}`}
                >
                  <category.icon className="w-6 h-6" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.3, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.03 
                    }}
                    whileHover={{ scale: 1.1 }}
                    className="skill-badge cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {/* Subtle glow on hover */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-3xl ${category.bgColor}`} />
            </GlassCard>
          ))}
        </div>

        {/* Scrolling tech marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 overflow-hidden"
        >
          <div className="glass-card py-6 px-4">
            <div className="flex gap-8 marquee">
              {[...skillCategories.flatMap(c => c.skills), ...skillCategories.flatMap(c => c.skills)].map((skill, i) => (
                <span key={`${skill}-${i}`} className="text-muted-foreground whitespace-nowrap font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};