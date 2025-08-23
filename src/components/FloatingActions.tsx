import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, MessageCircle, ArrowUp, Download, Github, Linkedin } from 'lucide-react';
import { Button } from './ui/button';

export function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      icon: MessageCircle,
      label: 'Contact',
      action: () => {
        const element = document.getElementById('contact');
        element?.scrollIntoView({ behavior: 'smooth' });
      },
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      icon: Download,
      label: 'Resume',
      action: () => {
        // Simulate resume download
        console.log('Downloading resume...');
      },
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      action: () => window.open('https://github.com/truongnat', '_blank'),
      color: 'bg-gray-800 hover:bg-gray-900',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      action: () => window.open('https://linkedin.com/in/truongdq', '_blank'),
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      icon: ArrowUp,
      label: 'Top',
      action: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
      color: 'bg-purple-500 hover:bg-purple-600',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-16 right-0 space-y-3"
          >
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    transition: { delay: index * 0.1 }
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0, 
                    y: 20,
                    transition: { delay: (actions.length - index - 1) * 0.05 }
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    size="sm"
                    onClick={action.action}
                    className={`w-12 h-12 rounded-full shadow-lg ${action.color} text-white border-0 group`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{action.label}</span>
                  </Button>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Button
          size="lg"
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl border-0"
        >
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Plus className="h-6 w-6" />
          </motion.div>
        </Button>
      </motion.div>
    </div>
  );
}