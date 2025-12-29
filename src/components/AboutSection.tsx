import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";
import { 
  Code2, 
  Palette, 
  Rocket, 
  Zap, 
  Target, 
  Heart,
  Lightbulb,
  Trophy
} from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Building scalable web apps with React, Next.js, and modern frameworks that users love.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting beautiful, intuitive interfaces with meticulous attention to every pixel.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Rocket,
    title: "WordPress Expert",
    description: "Creating dynamic WordPress sites with custom themes and blazing performance.",
    color: "text-pink-400",
    bgColor: "bg-pink-400/10",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "From coding to designing to video editing — solving problems with creativity.",
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
];

const highlights = [
  { icon: Target, text: "Scalable web applications", color: "text-primary" },
  { icon: Palette, text: "Modern UI/UX projects", color: "text-accent" },
  { icon: Rocket, text: "WordPress websites", color: "text-pink-400" },
];

const collaborations = [
  "React & Next.js",
  "WordPress Development",
  "Branding & Identity",
  "Creative Design",
];

const learning = [
  "Assembly Language",
  "Backend Architecture",
  "Server Optimization",
  "Security Best Practices",
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-4 relative">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      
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
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">About Me</span>
          </motion.div>
          
          <h2 className="section-title">Crafting Digital Excellence</h2>
          <p className="section-subtitle mx-auto">
            A passionate developer who transforms ideas into beautiful, functional digital experiences.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <GlassCard key={feature.title} delay={index * 0.1} className="group">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`p-4 rounded-2xl ${feature.bgColor} ${feature.color} w-fit mb-4`}
              >
                <feature.icon className="w-7 h-7" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-gradient transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* Info cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Currently Working On */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card-strong p-8 group hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">Active</span>
                </span>
                <h3 className="text-lg font-semibold text-foreground">Currently Working On</h3>
              </div>
            </div>
            <ul className="space-y-3">
              {highlights.map((item, index) => (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground/80 transition-colors"
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Looking to Collaborate */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-card-strong p-8 group hover:border-accent/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-accent/10">
                <Trophy className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Looking to Collaborate</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {collaborations.map((item, index) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card px-4 py-2 text-sm font-medium text-foreground/80 cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Currently Learning */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card-strong p-8 group hover:border-pink-400/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-pink-400/10">
                <Zap className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Currently Learning</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {learning.map((item, index) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card px-4 py-2 text-sm font-medium text-foreground/80 cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Fun fact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 glass-card px-6 py-4">
            <span className="text-2xl">⚡</span>
            <span className="text-muted-foreground">
              <span className="text-foreground font-medium">Fun fact:</span> I can switch from coding to designing to video editing — all in the same day!
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};