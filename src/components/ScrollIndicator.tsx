import { ChevronDown, Mouse } from 'lucide-react';

const ScrollIndicator = () => {
  return (
    <div className="flex flex-col items-center gap-2 scroll-indicator">
      <div className="cyber-border p-2">
        <Mouse className="w-6 h-6 text-foreground" />
      </div>
      <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        Scroll Down
      </span>
      <div className="flex flex-col">
        <ChevronDown className="w-4 h-4 text-primary" />
        <ChevronDown className="w-4 h-4 text-primary -mt-2" />
      </div>
    </div>
  );
};

export default ScrollIndicator;
