# components.md - Implementation Reference

## IMPORTANT: Read This First
This document contains the EXACT implementations to use across all pages.
Do NOT create new variations. Copy these patterns exactly.

---

## 1. Animation Variants (Use These Exactly)

```typescript
// ── Animation Config (copy to every page) ─────────────────────
const easing = [0.25, 0, 0, 1] as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: easing } 
  },
};
2. Button Components (Use These Exactly)
PrimaryButton
Animated underline effect
NO background fill
Uppercase, tracking-[0.2em]
React

const PrimaryButton = ({
  children,
  onClick,
  className,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) => (
  <motion.button
    whileHover="hover"
    initial="initial"
    onClick={onClick}
    disabled={disabled}
    className={cn(
      "group relative inline-flex items-center gap-2 overflow-hidden",
      "bg-transparent px-6 py-4",
      "text-xs font-bold tracking-[0.2em] text-[#FAFAFA] uppercase",
      "disabled:opacity-50 disabled:pointer-events-none",
      className
    )}
  >
    <span className="relative z-10 flex items-center gap-2">{children}</span>
    {/* Accent underline - grows on hover */}
    <motion.div
      variants={{
        initial: { scaleX: 0, originX: 0 },
        hover: { scaleX: 1, originX: 0 },
      }}
      transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF3D00]"
    />
    {/* Base line - shrinks on hover */}
    <motion.div
      variants={{
        initial: { scaleX: 1, originX: 1 },
        hover: { scaleX: 0, originX: 1 },
      }}
      transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
      className="absolute inset-x-0 bottom-0 h-[1px] bg-[#262626]"
    />
  </motion.button>
);
GhostButton
No border initially
Text changes from muted to foreground
Underline appears on hover
React

const GhostButton = ({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) => (
  <motion.button
    whileHover="hover"
    initial="initial"
    onClick={onClick}
    className={cn(
      "group relative inline-flex items-center gap-2 overflow-hidden",
      "bg-transparent px-4 py-3",
      "text-[10px] font-bold tracking-widest text-[#737373] uppercase",
      "hover:text-[#FAFAFA] transition-colors",
      className
    )}
  >
    <span className="relative z-10 flex items-center gap-2">{children}</span>
    <motion.div
      variants={{
        initial: { scaleX: 0, originX: 0 },
        hover: { scaleX: 1, originX: 0 },
      }}
      transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
      className="absolute inset-x-0 bottom-0 h-[1px] bg-[#FAFAFA]"
    />
  </motion.button>
);
SecondaryButton (Border + Fill Inversion)
Use when you need a bordered button
Inverts on hover
React

const SecondaryButton = ({
  children,
  onClick,
  className,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={cn(
      "group relative inline-flex items-center justify-center gap-2",
      "border border-[#262626] bg-[#0A0A0A] px-6 py-4",
      "text-[10px] font-bold tracking-widest text-[#FAFAFA] uppercase",
      "transition-all duration-300",
      "hover:bg-[#FAFAFA] hover:text-[#0A0A0A] hover:border-[#FAFAFA]",
      "disabled:opacity-50 disabled:pointer-events-none",
      className
    )}
  >
    {children}
  </button>
);
3. Page Structure Template
Every page MUST follow this structure:

React

export default function PageName() {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA] selection:bg-[#FF3D00] selection:text-white pb-32">
        
        {/* NOISE TEXTURE - Always include */}
        <div
          className="pointer-events-none fixed inset-0 opacity-[0.015] mix-blend-overlay z-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />

        {/* HERO SECTION */}
        <div className="relative pt-32 pb-16 px-8 md:px-16 border-b border-[#262626]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-12"
          >
            <div>
              <motion.h1 
                variants={fadeUp}
                className="text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter leading-none"
              >
                PAGE_TITLE.
              </motion.h1>
              <motion.div 
                variants={fadeUp}
                className="mt-6 flex items-center gap-6"
              >
                <div className="h-1 w-12 bg-[#FF3D00]" />
                <p className="text-sm font-bold tracking-[0.2em] text-[#737373] uppercase">
                  SUBTITLE DESCRIPTOR
                </p>
              </motion.div>
            </div>
            
            <motion.div variants={fadeUp} className="flex flex-col gap-4 min-w-[200px]">
              {/* Primary CTA buttons here */}
            </motion.div>
          </motion.div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-8 md:px-16 py-16">
          {/* Content sections */}
        </div>

      </div>
    </PageWrapper>
  );
}
4. Section Header Pattern
Use this exact pattern for section headers:

React

<div className="flex items-center gap-4 mb-12">
  <h2 className="text-3xl font-bold tracking-tighter uppercase">
    SECTION TITLE
  </h2>
  <div className="h-[1px] flex-1 bg-[#262626]" />
  <span className="text-xs font-bold tracking-[0.2em] text-[#737373] uppercase">
    {count.toString().padStart(2, "0")} ITEMS
  </span>
</div>
5. Card Grid Pattern
For card grids, use border-based layout (not gap):

React

<motion.div 
  variants={staggerContainer}
  initial="hidden"
  animate="show"
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]"
>
  {items.map((item) => (
    <motion.div
      key={item._id}
      variants={fadeUp}
      className="group relative border-b border-r border-[#262626] p-8 cursor-pointer overflow-hidden flex flex-col min-h-[300px]"
      onClick={() => handleClick(item._id)}
    >
      {/* White background reveal on hover */}
      <div className="absolute inset-0 bg-[#FAFAFA] origin-bottom scale-y-0 transition-transform duration-500 ease-[0.25,0,0,1] group-hover:scale-y-100 z-0" />
      
      <div className="relative z-10 flex-1 flex flex-col transition-colors duration-500 group-hover:text-[#0A0A0A]">
        {/* Card content */}
      </div>
    </motion.div>
  ))}
</motion.div>
6. Empty State Pattern
React

<div className="border border-[#262626] p-16 flex flex-col items-center text-center">
  <h3 className="text-4xl font-bold tracking-tighter mb-4 text-[#FAFAFA]">
    VOID.
  </h3>
  <p className="text-sm font-bold tracking-[0.2em] text-[#737373] uppercase mb-8">
    DESCRIPTIVE EMPTY STATE MESSAGE.
  </p>
  <PrimaryButton onClick={handleAction}>
    ACTION LABEL <ArrowRight className="w-4 h-4 ml-1" />
  </PrimaryButton>
</div>
7. Modal Pattern
React

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

function Modal({ open, onClose, children, title }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-2xl border border-[#262626] bg-[#0A0A0A] p-8 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Noise texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.015] mix-blend-overlay z-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,...")`,
                backgroundRepeat: "repeat",
              }}
            />

            <div className="relative z-10 flex items-center justify-between mb-8 border-b border-[#262626] pb-4">
              <h3 className="text-sm font-bold tracking-[0.2em] text-[#FAFAFA] uppercase">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="text-[#737373] hover:text-[#FAFAFA] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative z-10">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
8. Form Input Pattern
React

{/* Text Input */}
<div>
  <label className="text-[10px] font-bold tracking-[0.2em] text-[#737373] uppercase mb-3 block">
    FIELD LABEL
  </label>
  <input
    value={value}
    onChange={(e) => setValue(e.target.value)}
    placeholder="PLACEHOLDER TEXT..."
    className="w-full bg-transparent border-b border-[#262626] pb-2 text-sm text-[#FAFAFA] placeholder:text-[#262626] focus:outline-none focus:border-[#FAFAFA] transition-colors uppercase"
  />
</div>

{/* Textarea */}
<div>
  <label className="text-[10px] font-bold tracking-[0.2em] text-[#737373] uppercase mb-3 block">
    FIELD LABEL
  </label>
  <textarea
    value={value}
    onChange={(e) => setValue(e.target.value)}
    placeholder="PLACEHOLDER TEXT..."
    className="w-full min-h-[200px] bg-transparent border border-[#262626] p-4 text-sm text-[#FAFAFA] placeholder:text-[#262626] focus:outline-none focus:border-[#FAFAFA] transition-colors resize-y"
  />
</div>

{/* Select */}
<div>
  <label className="text-[10px] font-bold tracking-[0.2em] text-[#737373] uppercase mb-3 block">
    FIELD LABEL
  </label>
  <select
    value={value}
    onChange={(e) => setValue(e.target.value)}
    className="w-full bg-[#0A0A0A] border-b border-[#262626] pb-2 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#FAFAFA] transition-colors uppercase cursor-pointer appearance-none"
  >
    <option value="">SELECT OPTION</option>
  </select>
</div>
9. Tab Pattern
React

<div className="flex border-b border-[#262626]">
  {tabs.map((tab) => (
    <button
      key={tab.key}
      onClick={() => setActiveTab(tab.key)}
      className={cn(
        "px-6 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-colors relative",
        activeTab === tab.key
          ? "text-[#FAFAFA]"
          : "text-[#737373] hover:text-[#FAFAFA]"
      )}
    >
      {tab.label}
      {activeTab === tab.key && (
        <motion.div 
          layoutId="activeTab" 
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF3D00]" 
        />
      )}
    </button>
  ))}
</div>
10. Error/Alert Pattern
React

{/* Error */}
<div className="border border-[#FF3D00] p-4 text-[#FF3D00] text-xs font-bold tracking-[0.2em] uppercase">
  ERROR: {errorMessage}
</div>

{/* Success */}
<div className="border border-[#FF3D00] p-6 bg-[#FF3D00]/5">
  <p className="text-lg font-bold tracking-tight text-[#FF3D00] uppercase mb-2">
    SUCCESS TITLE
  </p>
  <p className="text-xs font-bold tracking-[0.2em] text-[#737373] uppercase">
    Success description.
  </p>
</div>
11. Loading State Pattern
React

{/* Skeleton Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {Array.from({ length: 3 }).map((_, idx) => (
    <div
      key={idx}
      className="h-64 border border-[#262626] bg-[#0A0A0A] animate-pulse"
    />
  ))}
</div>
12. Stats/Metric Display Pattern
React

<div className="flex items-center gap-6">
  <div className="text-[#FF3D00] text-5xl font-bold tracking-tighter">
    {value.toString().padStart(2, "0")}
  </div>
  <div>
    <h3 className="text-xl font-bold tracking-tight text-[#FAFAFA] uppercase">
      METRIC TITLE
    </h3>
    <p className="text-xs font-bold tracking-[0.2em] text-[#737373] uppercase mt-1">
      METRIC SUBTITLE
    </p>
  </div>
</div>
13. Icon Usage
Always use lucide-react with these specs:

Stroke width: default (don't modify)
Inline with buttons: w-4 h-4
Standalone/feature icons: w-5 h-5
Large decorative: w-8 h-8
Always use ml-1 or mr-2 for spacing in buttons
React

import { ArrowRight, X, Play, Plus } from "lucide-react";

// In button
<PrimaryButton>
  LABEL <ArrowRight className="w-4 h-4 ml-1" />
</PrimaryButton>

// Icon before text
<PrimaryButton>
  <Plus className="w-4 h-4 mr-2" /> LABEL
</PrimaryButton>