import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Github, Linkedin, Mail, MapPin, Phone, Send, Calendar } from 'lucide-react';

export function Contact() {
  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      subtitle: "Preferred method",
      value: "alex.chen@example.com",
      href: "mailto:alex.chen@example.com",
      color: "from-chart-1 to-chart-2"
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Schedule Call",
      subtitle: "30 min consultation",
      value: "Book a meeting",
      href: "#",
      color: "from-chart-3 to-chart-4"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      subtitle: "Available 9-5 PST",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
      color: "from-chart-5 to-primary"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="h-6 w-6" />,
      label: "GitHub",
      href: "https://github.com/alexchen",
      color: "hover:bg-gray-900 hover:text-white"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      href: "https://linkedin.com/in/alexchen",
      color: "hover:bg-blue-600 hover:text-white"
    },
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      href: "mailto:alex.chen@example.com",
      color: "hover:bg-red-500 hover:text-white"
    }
  ];

  return (
    <section id="contact" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-primary/10 to-chart-1/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-chart-2/10 to-chart-3/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-2 h-24 bg-primary/20 transform rotate-45" />
        <div className="absolute bottom-1/3 right-1/3 w-6 h-6 border-2 border-chart-1/30 rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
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
            <span className="text-sm tracking-widest uppercase">Get In Touch</span>
            <div className="w-12 h-px bg-primary"></div>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Let's Create
            <span className="text-primary block">Something Amazing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to bring your vision to life? I'm always excited to work on new projects 
            and collaborate with fellow creators.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={index}
                    href={method.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="block"
                  >
                    <Card className="border-0 bg-gradient-to-r from-card to-accent/10 hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-xl flex items-center justify-center text-white`}>
                            {method.icon}
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-1">{method.subtitle}</p>
                            <p className="text-sm font-medium text-primary">{method.value}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Follow My Journey</h3>
              <div className="flex gap-3">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 bg-card border border-border rounded-xl flex items-center justify-center text-muted-foreground transition-all duration-300 ${link.color}`}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 to-chart-1/5 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="h-5 w-5 text-primary" />
                <h4 className="font-medium text-foreground">Based in San Francisco</h4>
              </div>
              <p className="text-muted-foreground text-sm">
                Available for remote work and local collaborations. 
                Open to traveling for the right projects.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="border-0 bg-gradient-to-br from-card to-accent/10 shadow-2xl">
              <CardContent className="p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">Send me a message</h3>
                  <p className="text-muted-foreground">
                    Tell me about your project and let's discuss how we can work together
                  </p>
                </div>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                        First Name *
                      </label>
                      <Input 
                        id="firstName" 
                        placeholder="John" 
                        className="bg-input-background border-0 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                        Last Name *
                      </label>
                      <Input 
                        id="lastName" 
                        placeholder="Doe" 
                        className="bg-input-background border-0 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address *
                    </label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com" 
                      className="bg-input-background border-0 focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">
                      Project Type
                    </label>
                    <Input 
                      id="subject" 
                      placeholder="Web Development, Mobile App, Design System..." 
                      className="bg-input-background border-0 focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="budget" className="text-sm font-medium text-foreground">
                      Budget Range
                    </label>
                    <Input 
                      id="budget" 
                      placeholder="$5K - $10K, $10K - $25K, $25K+" 
                      className="bg-input-background border-0 focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Project Details *
                    </label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell me about your project, timeline, and any specific requirements..."
                      className="min-h-[150px] bg-input-background border-0 focus:ring-2 focus:ring-primary/20 resize-none"
                    />
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      type="submit" 
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </motion.div>

                  <p className="text-xs text-muted-foreground text-center">
                    I'll get back to you within 24 hours. Usually much sooner!
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}