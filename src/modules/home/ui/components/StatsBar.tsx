"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Counter = ({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref} className="inline-block">
      <motion.span
        className="inline-block"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {value}{suffix}
      </motion.span>
    </span>
  );
};

const stats = [
  { label: "Projects Delivered", value: 500, suffix: "+" },
  { label: "Global Clients", value: 120, suffix: "+" },
  { label: "Client Retention", value: 95, suffix: "%" },
  { label: "Industries Served", value: 10, suffix: "+" },
];

export function StatsBar() {
  return (
    <div className="w-full py-12 mt-6 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="space-y-2"
            >
              <div className="inline-block text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#4F46E5] bg-clip-text text-transparent">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-gray-600 font-medium text-sm md:text-lg tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}