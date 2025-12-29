import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code, Users, Briefcase, Coffee } from "lucide-react";

const stats = [
  { 
    icon: Briefcase, 
    value: 50, 
    suffix: "+", 
    label: "Projects Completed",
    color: "text-primary"
  },
  { 
    icon: Users, 
    value: 30, 
    suffix: "+", 
    label: "Happy Clients",
    color: "text-accent"
  },
  { 
    icon: Code, 
    value: 100, 
    suffix: "K+", 
    label: "Lines of Code",
    color: "text-pink-400"
  },
  { 
    icon: Coffee, 
    value: 999, 
    suffix: "+", 
    label: "Cups of Coffee",
    color: "text-amber-400"
  },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="stat-number">
      {count}{suffix}
    </span>
  );
};

export const StatsSection = () => {
  return (
    <section className="py-20 md:py-32 px-4 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card-strong p-8 md:p-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center relative group"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className={`inline-flex p-4 rounded-2xl glass-card mb-4 ${stat.color}`}
                >
                  <stat.icon className="w-8 h-8" />
                </motion.div>

                {/* Counter */}
                <div className="mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="text-muted-foreground font-medium">
                  {stat.label}
                </p>

                {/* Hover glow */}
                <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 rounded-2xl blur-3xl ${stat.color.replace('text-', 'bg-')}/10`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};