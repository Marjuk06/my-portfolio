import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar, ArrowRight } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    type: "work",
    title: "Full-Stack Developer",
    company: "Freelance",
    period: "2022 - Present",
    description: "Building custom web applications, e-commerce platforms, and enterprise solutions for clients worldwide.",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL"],
    gradient: "from-primary to-accent",
  },
  {
    type: "work",
    title: "Frontend Developer",
    company: "Tech Startup",
    period: "2021 - 2022",
    description: "Led the frontend development of a SaaS platform serving 10K+ users. Implemented real-time features and improved performance by 40%.",
    skills: ["Vue.js", "TypeScript", "Tailwind"],
    gradient: "from-accent to-pink-500",
  },
  {
    type: "education",
    title: "Computer Science",
    company: "University",
    period: "2019 - 2023",
    description: "Bachelor's degree with focus on Software Engineering and Web Technologies. Graduated with honors.",
    skills: ["Algorithms", "Data Structures", "System Design"],
    gradient: "from-pink-500 to-primary",
  },
];

const achievements = [
  { icon: Award, text: "50+ Projects", subtext: "Delivered", color: "text-primary" },
  { icon: Award, text: "30+ Clients", subtext: "Happy", color: "text-accent" },
  { icon: Award, text: "5+ Years", subtext: "Experience", color: "text-pink-400" },
];

// Smooth spring config
const springConfig = { type: "spring" as const, stiffness: 100, damping: 20 };
const quickSpring = { type: "spring" as const, stiffness: 400, damping: 25 };

const ExperienceCard = ({ exp, index }: { exp: typeof experiences[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ ...springConfig, delay: index * 0.15 }}
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent hidden md:block" />
      
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ ...springConfig, delay: index * 0.15 + 0.2 }}
        className="absolute left-6 top-8 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent border-4 border-background z-10 hidden md:block"
      />
      
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={springConfig}
        className="ml-0 md:ml-16 p-6 md:p-8 rounded-3xl border border-border/30 bg-background/40 backdrop-blur-xl hover:border-primary/30 group"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${exp.gradient} shadow-lg`}>
              {exp.type === "work" ? (
                <Briefcase className="w-5 h-5 text-white" />
              ) : (
                <GraduationCap className="w-5 h-5 text-white" />
              )}
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-gradient transition-all duration-500">
                {exp.title}
              </h3>
              <p className="text-primary font-medium">{exp.company}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground px-4 py-2 rounded-full bg-muted/30">
            <Calendar className="w-4 h-4" />
            <span>{exp.period}</span>
          </div>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          {exp.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {exp.skills.map((skill) => (
            <motion.span 
              key={skill} 
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="px-4 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ExperienceSection = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 md:py-32 px-4 relative">
      <div className="container max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={springConfig}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ ...springConfig, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 mb-6 rounded-full border border-border/30 bg-background/40 backdrop-blur-xl"
          >
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">My Journey</span>
          </motion.div>
          
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle mx-auto">
            Building expertise through hands-on projects and continuous learning.
          </p>
        </motion.div>

        {/* Achievements */}
        <div className="grid grid-cols-3 gap-4 md:gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.text}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -8, scale: 1.05 }}
              transition={{ ...springConfig, delay: index * 0.1 }}
              className="p-4 md:p-8 text-center rounded-3xl border border-border/30 bg-background/40 backdrop-blur-xl hover:border-primary/30 group"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <achievement.icon className={`w-8 h-8 md:w-10 md:h-10 mx-auto mb-3 ${achievement.color}`} />
              </motion.div>
              <span className="text-2xl md:text-3xl font-bold text-gradient block">{achievement.text}</span>
              <span className="text-sm text-muted-foreground">{achievement.subtext}</span>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.title} exp={exp} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={springConfig}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-xl shadow-primary/25"
          >
            <span>Let's Work Together</span>
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
