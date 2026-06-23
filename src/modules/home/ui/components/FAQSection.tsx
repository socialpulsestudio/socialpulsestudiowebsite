"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqData = [
  {
    question: "Do you work with international clients?",
    answer: "Absolutely. We work with clients across India, the US, the UK, the UAE, Australia, and Southeast Asia. Our teams are remote-first and experienced in async collaboration across time zones. Communication is seamless — we schedule overlap calls and use collaborative tools to keep projects on track regardless of geography.",
  },
  {
    question: "How do you price your engagements?",
    answer: "We offer three engagement models: project-based (fixed scope and price), retainer (ongoing monthly partnership), and a hybrid model for larger engagements. After your free strategy call, we send a detailed scope and quote with milestone-based payment terms. No surprises. No hidden fees.",
  },
  {
    question: " How long does a typical project take?",
    answer: "A landing page or marketing campaign can be live in 2–3 weeks. A full custom webapplication typically takes 8–16 weeks depending on complexity. Enterprise platform builds are scoped individually. During discovery, we give you a detailed project timeline with each milestone mapped out.",
  },
  {
    question: "How does the revision process work?",
    answer: "We offer unlimited revisions. You can provide feedback directly on the design files or through our project management portal until you are 100% satisfied.",
  },
  {
  question: "Can I hire you for just marketing or just software?",
  answer: "Yes, absolutely. Many of our clients start with one service and expand as they see results. Whether you need only a paid advertising campaign or only a mobile app, we can scope an engagement around your exact requirement. We never force a bundle.",
},
{
  question: "What happens after my project launches?",
  answer: "We offer post-launch support, performance monitoring, and growth optimisation retainers. 95% of our clients continue working with us after their first project, because we stay invested in your results, not just your deliverables.",
},
{
  question: "Why not hire a full-time in-house team?",
  answer: "A senior developer, a UX designer, an SEO specialist, a paid media manager, and a brand strategist together would cost you $300,000–$500,000+ per year in a Western market. With Social Pulse Studios, you get all of that expertise, coordinated under one strategic account, at a fraction of the cost and without the hiring risk, HR overhead, or ramp-up time.",
},
];

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-gray-600"
      >
        <span className="text-lg font-medium text-gray-900">{question}</span>
        
        {/* Animated Icon Container */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-900"
        >
          <Plus size={20} />
        </motion.div>
      </button>

      {/* Smooth Expanding Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="pb-6 pr-12 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection = ({ faqs }: { faqs?: { question: string; answer: string }[] }) => {
  const displayData = faqs && faqs.length > 0 ? faqs : faqData;
  return (
    <section className="mx-auto max-w-3xl px-6">

      <div className="rounded-3xl border border-gray-100 bg-white px-8 shadow-sm">
        {displayData.map((item, index) => (
          <FAQItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
    </section>
  );
};