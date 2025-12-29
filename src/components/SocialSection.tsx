import { motion } from "framer-motion";
import { 
  Github, 
  Facebook, 
  Instagram, 
  Twitter, 
  Twitch, 
  Mail,
  ExternalLink,
  Codepen,
  Linkedin,
  Youtube,
  Share2,
} from "lucide-react";

const socials = [
  { 
    name: "GitHub", 
    icon: Github, 
    url: "https://github.com/marjuk06",
    color: "group-hover:text-foreground group-hover:bg-foreground/10",
    followers: "1.2K",
  },
  { 
    name: "LinkedIn", 
    icon: Linkedin, 
    url: "https://linkedin.com/in/marjukamin",
    color: "group-hover:text-blue-500 group-hover:bg-blue-500/10",
    followers: "500+",
  },
  { 
    name: "Facebook", 
    icon: Facebook, 
    url: "https://facebook.com/marjuk06",
    color: "group-hover:text-blue-600 group-hover:bg-blue-600/10",
    followers: "2.5K",
  },
  { 
    name: "Instagram", 
    icon: Instagram, 
    url: "https://instagram.com/@marjukamin21",
    color: "group-hover:text-pink-500 group-hover:bg-pink-500/10",
    followers: "1.8K",
  },
  { 
    name: "Twitter/X", 
    icon: Twitter, 
    url: "https://x.com/marjuk06",
    color: "group-hover:text-foreground group-hover:bg-foreground/10",
    followers: "800+",
  },
  { 
    name: "YouTube", 
    icon: Youtube, 
    url: "https://youtube.com/@marjukamin",
    color: "group-hover:text-red-500 group-hover:bg-red-500/10",
    followers: "500+",
  },
  { 
    name: "Twitch", 
    icon: Twitch, 
    url: "https://twitch.tv/marjukamin06",
    color: "group-hover:text-purple-500 group-hover:bg-purple-500/10",
    followers: "200+",
  },
  { 
    name: "CodePen", 
    icon: Codepen, 
    url: "https://codepen.io/marjuk06",
    color: "group-hover:text-foreground group-hover:bg-foreground/10",
    followers: "300+",
  },
  { 
    name: "Bluesky", 
    icon: ExternalLink, 
    url: "https://bsky.app/profile/marjukamin06",
    color: "group-hover:text-sky-500 group-hover:bg-sky-500/10",
    followers: "100+",
  },
  { 
    name: "Email", 
    icon: Mail, 
    url: "mailto:marjukamin06@gmail.com",
    color: "group-hover:text-primary group-hover:bg-primary/10",
    followers: "24/7",
  },
];

export const SocialSection = () => {
  return (
    <section id="social" className="py-20 md:py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/3 to-transparent" />
      
      <div className="container max-w-5xl mx-auto relative">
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
            <Share2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Connect</span>
          </motion.div>
          
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle mx-auto">
            Find me on these platforms — let's build something amazing together.
          </p>
        </motion.div>

        {/* Social grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.08, y: -8 }}
              whileTap={{ scale: 0.95 }}
              className={`social-button flex-col gap-3 group ${social.color}`}
            >
              <social.icon className="w-7 h-7 transition-colors duration-300" />
              <span className="text-sm font-semibold transition-colors duration-300">{social.name}</span>
              <span className="text-xs text-muted-foreground">{social.followers}</span>
            </motion.a>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-6">
            Prefer email? No problem!
          </p>
          <motion.a
            href="mailto:marjukamin06@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 btn-primary"
          >
            <Mail className="w-5 h-5" />
            <span>marjukamin06@gmail.com</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};