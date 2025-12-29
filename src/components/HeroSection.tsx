import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Sparkles, Download, Play } from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import verifiedBadge from "@/assets/verified-badge.png";
import { useRef } from "react";

const roles = [
  "Full-Stack Developer",
  "UI/UX Designer", 
  "Creative Technologist",
  "Problem Solver",
];

// Buttery smooth spring config
const smoothSpring = { type: "spring" as const, stiffness: 100, damping: 20 };
const quickSpring = { type: "spring" as const, stiffness: 400, damping: 30 };

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center relative px-4 py-24 md:py-32 overflow-hidden"
    >
      <motion.div 
        style={{ y, opacity, scale }}
        className="container max-w-7xl mx-auto will-change-transform"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
        >
          {/* Enhanced Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Outer glow layers - simplified for performance */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-primary/15 rounded-full blur-[80px] scale-150" 
            />
            
            {/* Animated rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full profile-ring opacity-70 will-change-transform"
              style={{ padding: "3px" }}
            >
              <div className="w-full h-full rounded-full bg-background" />
            </motion.div>
            
            {/* Secondary ring - counter rotation */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 rounded-full opacity-30 will-change-transform"
              style={{
                background: "conic-gradient(from 180deg, transparent 60%, hsl(var(--primary)) 80%, transparent 100%)",
              }}
            />

            {/* Pulsing rings */}
            <div className="absolute -inset-12 rounded-full border border-primary/15 animate-pulse" />
            
            {/* Profile image container */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={quickSpring}
              className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden p-1.5 border border-border/30 bg-background/20 backdrop-blur-xl"
            >
              <img
                src={profileImage}
                alt="Marjuk Amin"
                className="w-full h-full object-cover rounded-full"
              />
            </motion.div>

            {/* Verified Badge */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, ...quickSpring }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="absolute -bottom-2 -right-2 md:bottom-4 md:right-4 cursor-pointer"
            >
              <motion.img
                src={verifiedBadge}
                alt="Verified"
                className="w-10 h-10 md:w-14 md:h-14"
                style={{ filter: "drop-shadow(0 4px 20px rgba(59,130,246,0.5))" }}
              />
            </motion.div>

            {/* Floating particles */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-8 w-3 h-3 rounded-full bg-primary/50"
            />
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 -left-10 w-2 h-2 rounded-full bg-accent/50"
            />
          </motion.div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...smoothSpring }}
              className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-full border border-border/30 bg-background/40 backdrop-blur-xl"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm font-medium text-foreground/80">
                Available for projects
              </span>
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, ...smoothSpring }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              I'm{" "}
              <span className="text-gradient relative">
                Marjuk Amin
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full origin-left"
                />
              </span>
            </motion.h1>

            {/* Animated roles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, ...smoothSpring }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8"
            >
              {roles.map((role, index) => (
                <motion.span
                  key={role}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, ...quickSpring }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 text-sm md:text-base font-medium text-muted-foreground rounded-full border border-border/30 bg-background/40 backdrop-blur-md"
                >
                  {role}
                </motion.span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, ...smoothSpring }}
              className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Building <span className="text-foreground font-medium">modern</span>, <span className="text-foreground font-medium">clean</span>, and <span className="text-foreground font-medium">efficient</span> digital experiences that make people happy.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, ...smoothSpring }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="mailto:marjukamin06@gmail.com"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={quickSpring}
                className="btn-primary flex items-center justify-center gap-3 group"
              >
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span>Let's Talk</span>
              </motion.a>
              
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={quickSpring}
                className="btn-glass flex items-center justify-center gap-3 group"
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>View Projects</span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={quickSpring}
                className="btn-glass flex items-center justify-center gap-3 group"
              >
                <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
                <span>Resume</span>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, ...smoothSpring }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer"
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            />
          </motion.div>
        </motion.a>
      </motion.div>
    </section>
  );
};
