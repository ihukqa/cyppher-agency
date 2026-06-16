import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  Terminal, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Database,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  Asterisk
} from "lucide-react";
import { 
  SiReact, 
  SiTypescript, 
  SiNodedotjs, 
  SiPostgresql, 
  SiNextdotjs, 
  SiTailwindcss,
  SiPython,
  SiDocker
} from "react-icons/si";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// Navigation Items
const navItems = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Works", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Process", href: "#process" },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.1], [0, 50]);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    console.log(data);
    setFormSubmitted(true);
    setTimeout(() => {
      form.reset();
      setFormSubmitted(false);
    }, 5000);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active section detection
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute("id") || "";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace(/.*\#/, "");
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      <Helmet>
        <title>Cyppher — Software & Web Development Agency</title>
        <meta name="description" content="Cyppher builds bespoke software and web experiences for ambitious brands. Expert in React, Node.js, TypeScript, and full-stack development." />
        <meta property="og:title" content="Cyppher — Software & Web Development Agency" />
        <meta property="og:description" content="Cyppher builds bespoke software and web experiences for ambitious brands. Expert in React, Node.js, TypeScript, and full-stack development." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cyppher.dev" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cyppher — Software & Web Development Agency" />
        <meta name="twitter:description" content="Cyppher builds bespoke software and web experiences for ambitious brands. Expert in React, Node.js, TypeScript, and full-stack development." />
        <link rel="canonical" href="https://cyppher.dev" />
      </Helmet>

      {/* Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{ 
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--border) / 0.3) 1px, transparent 0)', 
        backgroundSize: '40px 40px' 
      }}></div>

      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20 mix-blend-overlay" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
      }}></div>

      {/* Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => smoothScroll(e, "#hero")}
            className="flex items-center gap-2 font-bold text-lg text-foreground"
            data-testid="link-logo"
          >
            <Asterisk className="w-7 h-7 text-primary" strokeWidth={2.5} />
            <span>Cyppher</span>
          </a>

          {/* Desktop pill nav */}
          <nav className="hidden md:flex items-center gap-1 bg-black/[0.06] rounded-xl p-1">
            {navItems.map((item, i) => {
              const sectionId = item.href.replace("#", "");
              const isActive =
                activeSection === sectionId ||
                (activeSection === "" && item.href === "#hero");
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => smoothScroll(e, item.href)}
                  className={`px-4 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.06 }}
                  data-testid={`link-nav-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </motion.a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <motion.a
            href="#contact"
            onClick={(e) => smoothScroll(e as any, "#contact")}
            className="hidden md:flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-foreground/90 transition-colors"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
            data-testid="button-nav-contact"
          >
            Book a call
            <ArrowRight size={14} />
          </motion.a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-black/[0.06] text-foreground border-0 cursor-pointer"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="button-mobile-menu"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-60 bg-black/50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-full max-w-[380px] bg-white border-l border-black/10 z-[61] flex flex-col md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between px-5 py-5 border-b border-black/10 font-semibold text-[15px] text-foreground">
                <span>Menu</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="flex items-center justify-center w-9 h-9 rounded-xl hover:bg-black/[0.06] border-0 bg-transparent text-foreground cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 px-5 py-5 overflow-y-auto">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-between py-4 border-b border-black/10 text-xl font-medium text-foreground no-underline group"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={(e) => { smoothScroll(e, item.href); setMobileMenuOpen(false); }}
                    data-testid={`link-mobile-${item.name.toLowerCase()}`}
                  >
                    <span>{item.name}</span>
                    <ArrowRight size={20} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </motion.a>
                ))}
              </nav>
              <div className="px-5 py-5 border-t border-black/10">
                <a
                  href="#contact"
                  onClick={(e) => { smoothScroll(e as any, "#contact"); setMobileMenuOpen(false); }}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-foreground text-background rounded-xl text-[15px] font-medium no-underline"
                  data-testid="button-mobile-contact"
                >
                  Book a call
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center pt-20 pb-10">
          <div className="container mx-auto px-6">
            <motion.div 
              style={{ opacity: heroOpacity, y: heroY }}
              className="max-w-4xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-primary/30 bg-primary/5 text-primary text-xs font-mono uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Secure. Scalable. Precise.
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.05] mb-8">
                We engineer <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-900">
                  digital leverage.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 font-light leading-relaxed">
                Cyppher is a boutique technical agency building bespoke software and web experiences for ambitious brands who demand precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="rounded-none font-mono h-14 px-8 text-base"
                  onClick={(e) => { smoothScroll(e as any, "#work"); }}
                  data-testid="button-hero-work"
                >
                  VIEW OUR WORK
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="rounded-none font-mono h-14 px-8 text-base bg-background/50 backdrop-blur"
                  onClick={(e) => { smoothScroll(e as any, "#contact"); }}
                  data-testid="button-hero-contact"
                >
                  TRANSMIT SIGNAL
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 md:py-32 bg-secondary/30 relative border-t border-border">
          <div className="container mx-auto px-6">
            <div className="mb-16 md:mb-24">
              <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">01 // Capabilities</h2>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Architected for scale.</h3>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Code2 className="w-8 h-8 mb-6 text-primary" />,
                  title: "Custom Software",
                  desc: "Bespoke web applications, internal tools, and SaaS platforms built with modern, robust architectures."
                },
                {
                  icon: <Layers className="w-8 h-8 mb-6 text-primary" />,
                  title: "Web Experiences",
                  desc: "High-performance marketing sites and e-commerce experiences that convert and leave a lasting impression."
                },
                {
                  icon: <Terminal className="w-8 h-8 mb-6 text-primary" />,
                  title: "System Integration",
                  desc: "Connecting disparate systems, legacy software migration, and robust API development."
                }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 border border-border bg-card hover:border-primary/50 transition-colors group"
                >
                  {service.icon}
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="sticky top-32">
                <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">02 // Protocol</h2>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Zero friction.<br/>Maximum output.</h3>
                <p className="text-lg text-muted-foreground max-w-md">
                  We don't do bloat. Our process is designed to move fast, break nothing, and deliver production-ready code.
                </p>
              </div>
              
              <div className="space-y-12">
                {[
                  { num: "01", title: "Discovery & Architecture", desc: "We map the exact specifications of your problem before writing a single line of code. Measure twice, cut once." },
                  { num: "02", title: "Rapid Prototyping", desc: "We build functional prototypes to validate UX and technical feasibility within days, not weeks." },
                  { num: "03", title: "Iterative Engineering", desc: "Production code is written in tight sprints with continuous deployment and complete transparency." },
                  { num: "04", title: "Launch & Scale", desc: "Rigorous testing, optimized delivery, and ongoing support to ensure your system scales gracefully." }
                ].map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative pl-12 border-l border-border"
                  >
                    <div className="absolute left-0 top-0 w-8 h-[1px] bg-primary -translate-x-[1px]"></div>
                    <span className="text-sm font-mono text-primary mb-2 block">{step.num}</span>
                    <h4 className="text-2xl font-bold mb-3">{step.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-24 md:py-32 bg-secondary/20 border-y border-border">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
              <div>
                <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">03 // Artifacts</h2>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Recent Deployments.</h3>
              </div>
              <Button variant="outline" className="rounded-none font-mono">
                VIEW ARCHIVE <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {[
                { 
                  title: "Aura Vault", 
                  category: "Fintech Dashboard", 
                  img: "/portfolio-1.png",
                  tags: ["React", "TypeScript", "Node.js"]
                },
                { 
                  title: "Maison", 
                  category: "E-Commerce", 
                  img: "/portfolio-2.png",
                  tags: ["Next.js", "Shopify", "Tailwind"]
                },
                { 
                  title: "Citadel", 
                  category: "Security Protocol", 
                  img: "/portfolio-3.png",
                  tags: ["Vue", "Python", "AWS"]
                },
                { 
                  title: "Nexus", 
                  category: "Logistics Engine", 
                  img: "/portfolio-4.png",
                  tags: ["React", "PostgreSQL", "Go"]
                }
              ].map((project, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video mb-6 overflow-hidden bg-muted border border-border">
                    <img 
                      src={project.img} 
                      alt={`Screenshot of ${project.title}`}
                      loading="lazy"
                      width={800}
                      height={450}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
                      <p className="text-muted-foreground">{project.category}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-end max-w-[200px]">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-mono border border-border px-2 py-1 bg-background">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section id="tech" className="py-24 border-b border-border overflow-hidden">
          <div className="container mx-auto px-6 text-center mb-16">
            <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">04 // Technology</h2>
            <h3 className="text-3xl font-bold tracking-tight">Our Core Stack</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 container mx-auto px-6">
            <SiReact className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiNextdotjs className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiTypescript className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiNodedotjs className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiPython className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiPostgresql className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiDocker className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
            <SiTailwindcss className="w-10 h-10 md:w-16 md:h-16 hover:text-primary transition-colors hover:opacity-100 cursor-help" />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-8" />
              <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">05 // The Agency</h2>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Not a vendor. A partner.</h3>
              <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                Cyppher was founded by engineers who were tired of bloated agency models. We keep our team lean, our code clean, and our standards obsessively high. When you hire us, you get direct access to senior technical talent—no account managers, no telephone game.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-8 border-t border-border pt-12 text-left">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm font-mono text-muted-foreground uppercase">Senior Talent</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">0</div>
                  <div className="text-sm font-mono text-muted-foreground uppercase">Middlemen</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm font-mono text-muted-foreground uppercase">Transparent Comms</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="p-8 border border-primary-foreground/20 relative">
                <div className="absolute top-0 right-0 w-16 h-16 border-l border-b border-primary-foreground/20"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-r border-t border-primary-foreground/20"></div>
                <Zap className="w-8 h-8 mb-6 text-primary-foreground/50" />
                <p className="text-xl md:text-2xl font-display mb-8 leading-snug">
                  "Cyppher didn't just build what we asked for. They analyzed our business model and architected a solution that reduced our server costs by 40% while improving latency."
                </p>
                <div>
                  <p className="font-bold">Elena Rostova</p>
                  <p className="text-primary-foreground/70 text-sm font-mono">CTO, Meridian Systems</p>
                </div>
              </div>
              <div className="p-8 border border-primary-foreground/20 relative mt-12 md:mt-0">
                <div className="absolute top-0 right-0 w-16 h-16 border-l border-b border-primary-foreground/20"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-r border-t border-primary-foreground/20"></div>
                <Zap className="w-8 h-8 mb-6 text-primary-foreground/50" />
                <p className="text-xl md:text-2xl font-display mb-8 leading-snug">
                  "The most technically proficient team we've ever worked with. Their code is precise, their communication is flawless, and the final product is stunning."
                </p>
                <div>
                  <p className="font-bold">Marcus Chen</p>
                  <p className="text-primary-foreground/70 text-sm font-mono">Founder, Vora</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">06 // Initiate</h2>
                <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Let's build.</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Whether you have a detailed technical spec or just a concept, we're ready to engineer the solution.
                </p>
                
                <div className="space-y-4 text-sm font-mono text-muted-foreground">
                  <p className="flex items-center gap-2"><Database className="w-4 h-4 text-primary" /> SECURE COMMS</p>
                  <p className="flex items-center gap-2"><Zap className="w-4 h-4 text-primary" /> RESPONSE &lt; 24H</p>
                  <a href="mailto:hello@cyppher.dev" className="flex items-center gap-2 hover:text-primary transition-colors mt-8 inline-flex border border-border p-4 bg-card">
                    hello@cyppher.dev <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <div className="bg-card border border-border p-8 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
                
                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <CheckCircle2 className="w-16 h-16 text-primary mb-6" />
                    <h4 className="text-2xl font-bold mb-2">Signal Received.</h4>
                    <p className="text-muted-foreground">We will be in touch shortly.</p>
                  </motion.div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-mono text-xs uppercase">Name / Entity</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Jane Doe" 
                                className="rounded-none border-border bg-background h-12 focus-visible:ring-primary" 
                                data-testid="input-name"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-mono text-xs uppercase">Transmission Vector (Email)</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="jane@example.com" 
                                className="rounded-none border-border bg-background h-12 focus-visible:ring-primary" 
                                data-testid="input-email"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-mono text-xs uppercase">Payload (Project Details)</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your objectives..." 
                                className="rounded-none border-border bg-background min-h-[150px] resize-none focus-visible:ring-primary" 
                                data-testid="input-message"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full rounded-none h-14 font-mono text-base tracking-tight"
                        disabled={form.formState.isSubmitting}
                        data-testid="button-submit"
                      >
                        {form.formState.isSubmitting ? "TRANSMITTING..." : "SEND SIGNAL"}
                      </Button>
                    </form>
                  </Form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-card">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-bold tracking-tighter">
            <div className="w-6 h-6 bg-primary text-primary-foreground flex items-center justify-center font-mono text-xs leading-none">C</div>
            CYPPHER
          </div>
          <p className="text-sm text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} Cyppher Agency. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground font-mono">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
