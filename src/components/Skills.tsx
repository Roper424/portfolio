import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Award, Calendar, ExternalLink, CheckCircle } from 'lucide-react';
import { skills_section } from 'data-json'

const { categories, tools, certifications, learningGoals } = skills_section

type SkillCategory = keyof typeof skills_section.categories;

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('frontend');

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'bg-green-100 text-green-700 border-green-200';
      case 'Advanced': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Beginner': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <section id="skills" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background">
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
            <span className="text-sm tracking-widest uppercase">Skills & Expertise</span>
            <div className="w-12 h-px bg-primary"></div>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Technical
            <span className="text-primary block">Arsenal</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit built through years of hands-on experience and continuous learning
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {Object.entries(categories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key as SkillCategory)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${activeCategory === key
                ? 'bg-primary text-primary-foreground shadow-lg'
                : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
            >
              {category.title}
            </button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <Card className="border-0 bg-gradient-to-br from-card to-accent/10 shadow-2xl">
            <CardContent className="p-8">
              <div className={`w-full h-2 bg-gradient-to-r ${categories[activeCategory].color} rounded-full mb-8`}></div>

              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
                {categories[activeCategory].title}
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories[activeCategory].skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-background/50 rounded-xl p-6 hover:bg-background/70 transition-all duration-300 border border-border/10"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{skill.icon}</span>
                      <div>
                        <h4 className="font-medium text-foreground">{skill.name}</h4>
                        <span className="text-sm text-muted-foreground">{skill.experience}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <Badge
                        variant="outline"
                        className={`text-xs px-3 py-1 ${getLevelColor(skill.level)}`}
                      >
                        {skill.level}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tools & Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8 mb-20"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Tools & Technologies</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The ecosystem of tools I use daily to build amazing products
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="bg-card border border-border/20 rounded-lg p-4 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-center space-y-2">
                  <h4 className="font-medium text-foreground">{tool.name}</h4>
                  <Badge variant="secondary" className="text-xs">
                    {tool.category}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Certifications & Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-4 text-muted-foreground mb-6">
              <Award className="h-5 w-5" />
              <span className="text-sm tracking-widest uppercase">Certifications & Learning</span>
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Continuous Growth
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Staying ahead of the curve through formal certifications and continuous learning
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-card to-accent/10 shadow-xl hover:shadow-2xl transition-all duration-500">
                  {/* Background Gradient */}
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${cert.color}`}></div>

                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {cert.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <Badge variant="secondary" className="text-xs">
                            {cert.level}
                          </Badge>
                        </div>
                        <h4 className="text-lg font-bold text-foreground mb-1">
                          {cert.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {cert.provider}
                        </p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {cert.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Achieved {cert.date}</span>
                      </div>
                      <a
                        href={cert.verificationUrl}
                        className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors group-hover:gap-3 duration-300"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Current Learning Goals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="border-0 bg-gradient-to-br from-primary/5 via-card to-chart-1/5 shadow-xl">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h4 className="text-2xl font-bold text-foreground mb-3">
                    Currently Learning
                  </h4>
                  <p className="text-muted-foreground">
                    My ongoing journey to master new technologies and concepts
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {learningGoals.map((goal, index) => (
                    <motion.div
                      key={goal.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-background/50 rounded-xl p-6 border border-border/20 hover:bg-background/70 transition-all duration-300"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl">{goal.icon}</span>
                        <div>
                          <h5 className="font-medium text-foreground text-sm">
                            {goal.title}
                          </h5>
                          <p className="text-xs text-muted-foreground">
                            {goal.provider}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">Progress</span>
                          <span className="text-xs font-medium text-primary">
                            {goal.progress}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${goal.progress}%` }}
                            transition={{ duration: 1.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="h-full bg-gradient-to-r from-primary to-chart-1 rounded-full"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Est. completion: {goal.estimatedCompletion}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}