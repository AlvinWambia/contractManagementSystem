"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const features = [
  {
    title: "Draft contracts in seconds",
    description:
      "Use our visual builder to create templates and draft contracts in record time. No coding skills required.",
  },
  {
    title: "Collaborate with your whole team",
    description:
      "Invite your legal, sales, and operations teams to review and edit contracts together in real-time.",
  },
  {
    title: "Sign and track easily",
    description:
      "Send contracts for e-signature with a single click. Track status and get notifications when they are signed.",
  },
];

export function ScrollProgressSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  // Highlight elements based on how far we've scrolled
  const activeIndex = useTransform(scrollYProgress, (pos) => {
    if (pos < 0.33) return 0;
    if (pos < 0.66) return 1;
    return 2;
  });

  return (
    <section ref={containerRef} className="py-32 bg-background relative border-t border-border">
      <div className="container px-10 mx-auto max-w-6xl">
        <div className="text-center mb-24">
          <h2 className="text-4xl font-bold tracking-tight mb-4">How Clause Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A seamless workflow from creation to signature.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
          {/* Left Column: Progress Steps */}
          <div className="md:w-1/2 relative">
            {/* The actual visual progress line */}
            <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-muted">
              <motion.div
                className="w-full bg-primary origin-top"
                style={{ scaleY: scrollYProgress }}
              />
            </div>

            <div className="space-y-32 py-4 pl-12">
              {features.map((feature, idx) => (
                <StepItem key={idx} index={idx} activeIndex={activeIndex} feature={feature} />
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Visuals */}
          <div className="md:w-1/2 relative h-[600px] md:h-auto">
            <div className="sticky top-1/3 w-full aspect-video bg-secondary rounded-2xl border border-border shadow-sm flex items-center justify-center overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-primary/5 flex items-center justify-center text-4xl"
                animate={{
                   opacity: [0, 1],
                   scale: [0.95, 1]
                }}
                transition={{ duration: 0.5 }}
              >
                {/* Visual changing based on index can go here */}
                <span className="font-medium text-muted-foreground">Illustration placeholder</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepItem({ 
  index, 
  activeIndex, 
  feature 
}: { 
  index: number; 
  activeIndex: any; 
  feature: { title: string; description: string } 
}) {
  const isActive = useTransform(activeIndex, (val) => val === index);
  const opacity = useTransform(isActive, (active) => (active ? 1 : 0.4));
  const indicatorColor = useTransform(isActive, (active) => (active ? "bg-primary" : "bg-muted"));

  return (
    <motion.div style={{ opacity }} className="relative">
      <motion.div 
        className="absolute -left-[45px] top-1 w-6 h-6 rounded-full border-4 border-background z-10"
        style={{ backgroundColor: indicatorColor as any }}
      />
      <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
      <p className="text-lg text-muted-foreground leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
}
