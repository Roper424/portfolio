import { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { hero_section } from 'data-json'
import { cn } from './ui/utils';

const colorsClass = ['bg-primary/10', 'bg-chart-1/10', 'bg-chart-2/10', 'bg-chart-3/10'];

const getColorClass = (index: number) => {
  return colorsClass[index % colorsClass.length];
};

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-background via-accent/20 to-muted/30 mt-32 md:mt-28 lg:mt-0">
      <div className="absolute inset-0">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-primary/10 to-chart-1/10 blur-3xl"
          style={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
          }}
          initial={{ x: -100, y: -100 }}
          animate={{ x: mousePosition.x * 0.02, y: mousePosition.y * 0.02 }}
          transition={{ type: 'spring', damping: 50, stiffness: 100 }}
        />
        <motion.div
          className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-gradient-to-l from-chart-2/10 to-chart-3/10 blur-3xl"
          style={{
            x: -mousePosition.x * 0.01,
            y: -mousePosition.y * 0.01,
          }}
        />
      </div>

      {/* Geometric decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-4 h-4 bg-primary rotate-45 opacity-60" />
        <div className="absolute top-40 right-20 w-6 h-6 border-2 border-chart-1 rotate-12" />
        <div className="absolute bottom-32 left-1/4 w-8 h-8 bg-chart-2 rounded-full opacity-40" />
        <div className="absolute bottom-20 right-1/3 w-3 h-16 bg-gradient-to-t from-chart-3 to-transparent opacity-50" />
      </div>

      <div className="relative z-10 flex items-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Main content */}
            <div className="lg:col-span-8 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4 text-muted-foreground mb-4">
                  <div className="w-12 h-px bg-primary"></div>
                  <span className="text-sm tracking-widest uppercase">Creative Developer</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-none">
                  <span className="block text-foreground">
                    {hero_section.name1}
                  </span>
                  <span className="block text-primary font-extralight">
                    {hero_section.name2}
                  </span>
                </h1>

                <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground max-w-2xl leading-relaxed">
                  {hero_section.desc1}
                  <span className="text-primary font-medium">{hero_section.desc2}</span> with {" "}
                  <span className="text-chart-1 font-medium">{hero_section.desc3}</span>
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button size="lg" className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full">
                  <span>Explore My Work</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 rounded-full">
                  <Download className="mr-2 h-5 w-5" />
                  <span>Download Resume</span>
                </Button>
              </motion.div>
            </div>

            {/* Sidebar info */}
            <div className="lg:col-span-4 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 space-y-6"
              >
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-3">Currently</h3>
                  <p className="text-muted-foreground">
                    {hero_section.role} at <span className="text-primary">{hero_section.company}</span>
                  </p>
                  <p className="text-muted-foreground mt-2">
                    {hero_section.desc_for_company}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-foreground mb-3">Specializing In</h3>
                  <div className="flex flex-wrap gap-2">
                    {
                      hero_section.specializing.map((skill, idx) => (
                        <span key={idx} className={cn("px-3 py-1 text-primary rounded-full text-sm", getColorClass(idx))}>{skill}</span>
                      ))
                    }
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-foreground mb-3">Connect</h3>
                  <div className="flex gap-3">
                    <a href={hero_section.socials.github} className="w-10 h-10 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary rounded-full flex items-center justify-center transition-all duration-300">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href={hero_section.socials.linkedin} className="w-10 h-10 bg-chart-1/10 hover:bg-chart-1 hover:text-white text-chart-1 rounded-full flex items-center justify-center transition-all duration-300">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={hero_section.socials.email} className="w-10 h-10 bg-chart-2/10 hover:bg-chart-2 hover:text-white text-chart-2 rounded-full flex items-center justify-center transition-all duration-300">
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-center space-y-2"
              >
                <div className="text-3xl font-bold text-primary">{hero_section.experience}</div>
                <div className="text-muted-foreground">Years Experience</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}