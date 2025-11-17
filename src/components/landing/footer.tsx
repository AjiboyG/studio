import { Sparkles, Twitter, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-card/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center mb-4">
              <Sparkles className="h-6 w-6 mr-2 text-primary" />
              <span className="font-bold text-lg font-headline">Beacon of Light</span>
            </div>
            <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} Beacon of Light Ministry. All Rights Reserved.</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-semibold text-foreground mb-4 font-headline">Connect With Us</h3>
            <div className="flex space-x-6">
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors"><Twitter /></a>
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><Facebook /></a>
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors"><Instagram /></a>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end">
             <h3 className="font-semibold text-foreground mb-4 font-headline">Ready to Begin?</h3>
             <Button className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                Book a Counseling Session
             </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
