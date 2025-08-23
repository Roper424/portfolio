import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, MapPin } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: "Senior Full-Stack Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      duration: "2022 - Present",
      description: "Lead development of enterprise-scale applications serving 100K+ users. Architected microservices infrastructure and mentored junior developers.",
      achievements: [
        "Improved application performance by 40%",
        "Led migration to cloud-native architecture",
        "Mentored team of 8 developers"
      ],
      technologies: ["React", "Node.js", "AWS", "TypeScript", "Docker"]
    },
    {
      title: "Full-Stack Developer",
      company: "StartupXYZ",
      location: "Austin, TX",
      duration: "2020 - 2022",
      description: "Built the core platform from ground up, implementing real-time features and payment processing. Collaborated closely with product and design teams.",
      achievements: [
        "Developed MVP in 6 months",
        "Implemented real-time messaging system",
        "Integrated multiple payment gateways"
      ],
      technologies: ["Vue.js", "Python", "PostgreSQL", "Redis", "Stripe"]
    },
    {
      title: "Frontend Developer",
      company: "Digital Agency Pro",
      location: "Remote",
      duration: "2018 - 2020",
      description: "Created responsive web applications for various clients. Focused on performance optimization and accessibility standards.",
      achievements: [
        "Delivered 20+ client projects",
        "Achieved 95+ Lighthouse scores",
        "Implemented automated testing workflows"
      ],
      technologies: ["React", "JavaScript", "SCSS", "Webpack", "Jest"]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl mb-4 text-foreground">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey and key accomplishments
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="relative">
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-full h-8 w-0.5 bg-border hidden sm:block"></div>
              )}
              
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl text-foreground">{exp.title}</CardTitle>
                    <p className="text-lg text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                <div>
                  <h4 className="mb-2 text-foreground">Key Achievements:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 text-foreground">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}