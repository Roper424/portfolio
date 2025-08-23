import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Command, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { keys: ['⌘', 'K'], description: 'Open command palette', action: 'cmd+k' },
    { keys: ['⌘', 'D'], description: 'Toggle dark mode', action: 'cmd+d' },
    { keys: ['G', 'H'], description: 'Go to home', action: 'g+h' },
    { keys: ['G', 'A'], description: 'Go to about', action: 'g+a' },
    { keys: ['G', 'S'], description: 'Go to skills', action: 'g+s' },
    { keys: ['G', 'P'], description: 'Go to projects', action: 'g+p' },
    { keys: ['G', 'C'], description: 'Go to contact', action: 'g+c' },
    { keys: ['?'], description: 'Show shortcuts', action: '?' },
    { keys: ['Esc'], description: 'Close modals', action: 'escape' },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle shortcuts modal with ?
      if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      
      // Close with Escape
      if (e.key === 'Escape') {
        setIsOpen(false);
      }

      // Navigation shortcuts
      if (e.key === 'g') {
        const handleSecondKey = (e2: KeyboardEvent) => {
          switch (e2.key) {
            case 'h':
              window.scrollTo({ top: 0, behavior: 'smooth' });
              break;
            case 'a':
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              break;
            case 's':
              document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
              break;
            case 'p':
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              break;
            case 'c':
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              break;
          }
          document.removeEventListener('keydown', handleSecondKey);
        };
        document.addEventListener('keydown', handleSecondKey);
        setTimeout(() => document.removeEventListener('keydown', handleSecondKey), 2000);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="w-full max-w-md bg-card/95 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Command className="h-5 w-5" />
                  Keyboard Shortcuts
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {shortcuts.map((shortcut, index) => (
                  <motion.div
                    key={shortcut.action}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between py-2"
                  >
                    <span className="text-sm text-muted-foreground">
                      {shortcut.description}
                    </span>
                    <div className="flex gap-1">
                      {shortcut.keys.map((key, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="px-2 py-1 text-xs font-mono bg-muted text-foreground"
                        >
                          {key}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                ))}
                <div className="pt-4 border-t border-border/20">
                  <p className="text-xs text-muted-foreground text-center">
                    Press <Badge variant="secondary" className="px-1 py-0 text-xs">?</Badge> to toggle this menu
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}