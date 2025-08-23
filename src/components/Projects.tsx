import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Projects() {
  const [filter, setFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'design', label: 'Design Systems' }
  ];

  const projects = [
    {
      id: 1,
      title: "FinTech Dashboard",
      category: "web",
      description: "A comprehensive financial analytics platform with real-time data visualization and portfolio management features.",
      image: "financial dashboard analytics",
      technologies: ["React", "TypeScript", "D3.js", "Node.js", "PostgreSQL"],
      stats: { users: "50K+", performance: "99.9%", growth: "+340%" },
      year: "2024",
      status: "Live",
      demoUrl: "https://fintech-demo.example.com",
      githubUrl: "https://github.com/alexchen/fintech-dashboard",
      featured: true
    },
    {
      id: 2,
      title: "E-Learning Platform",
      category: "web",
      description: "Interactive learning platform with video streaming, progress tracking, and collaborative features for remote education.",
      image: "online learning platform",
      technologies: ["Next.js", "Prisma", "WebRTC", "AWS", "Stripe"],
      stats: { users: "25K+", completion: "89%", satisfaction: "4.8/5" },
      year: "2024",
      status: "Live",
      demoUrl: "https://elearning-demo.example.com",
      githubUrl: "https://github.com/alexchen/elearning-platform",
      featured: true
    },
    {
      id: 3,
      title: "Mobile Fitness App",
      category: "mobile",
      description: "Cross-platform fitness tracking app with AI-powered workout recommendations and social features.",
      image: "fitness mobile app",
      technologies: ["React Native", "Firebase", "TensorFlow", "Redux"],
      stats: { downloads: "100K+", rating: "4.7/5", retention: "78%" },
      year: "2023",
      status: "Live",
      demoUrl: "https://fitness-app.example.com",
      githubUrl: "https://github.com/alexchen/fitness-app",
      featured: false
    },
    {
      id: 4,
      title: "Design System Library",
      category: "design",
      description: "Comprehensive design system with 50+ components, built for scalability and accessibility across multiple platforms.",
      image: "design system components",
      technologies: ["Storybook", "Figma", "React", "Sass", "TypeScript"],
      stats: { components: "50+", teams: "12", downloads: "10K+" },
      year: "2023",
      status: "Open Source",
      demoUrl: "https://design-system.example.com",
      githubUrl: "https://github.com/alexchen/design-system",
      featured: false
    },
    {
      id: 5,
      title: "Real Estate Platform",
      category: "web",
      description: "Modern real estate marketplace with advanced search, virtual tours, and integrated mortgage calculator.",
      image: "real estate platform",
      technologies: ["Vue.js", "Python", "MapBox", "Elasticsearch"],
      stats: { listings: "15K+", users: "30K+", conversion: "12%" },
      year: "2023",
      status: "Live",
      demoUrl: "https://realestate-demo.example.com",
      githubUrl: "https://github.com/alexchen/realestate-platform",
      featured: false
    },
    {
      id: 6,
      title: "Healthcare Analytics",
      category: "web",
      description: "HIPAA-compliant healthcare analytics dashboard for hospitals to track patient outcomes and resource utilization.",
      image: "healthcare analytics dashboard",
      technologies: ["React", "Python", "TensorFlow", "PostgreSQL"],
      stats: { hospitals: "25+", patients: "500K+", accuracy: "94%" },
      year: "2022",
      status: "Enterprise",
      demoUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-4 text-muted-foreground mb-6">
            <div className="w-12 h-px bg-primary"></div>
            <span className="text-sm tracking-widest uppercase">Featured Work</span>
            <div className="w-12 h-px bg-primary"></div>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Selected
            <span className="text-primary block">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of my recent work spanning web applications, mobile apps, and design systems
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-foreground mb-8"
          >
            Featured Projects
          </motion.h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                className="group"
              >
                <Card className="overflow-hidden border-0 bg-card shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={`https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop`}
                      alt={project.title}
                      className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ 
                        opacity: hoveredProject === project.id ? 1 : 0,
                        y: hoveredProject === project.id ? 0 : 20
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-6 left-6 right-6 flex gap-3"
                    >
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </Button>
                      <Button size="sm" variant="outline" className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </Button>
                    </motion.div>
                  </div>

                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {project.year}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={`${project.status === 'Live' ? 'border-green-500 text-green-500' : 'border-blue-500 text-blue-500'}`}
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-lg font-bold text-primary">{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filterItem) => (
            <button
              key={filterItem.id}
              onClick={() => setFilter(filterItem.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                filter === filterItem.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              {filterItem.label}
            </button>
          ))}
        </motion.div>

        {/* All Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 bg-card hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop`}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-black/50 text-white">
                        {project.year}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-foreground">{project.title}</h3>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Demo
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}