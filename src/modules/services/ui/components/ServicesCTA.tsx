import BookCallButton from "@/components/ui/BookCallButton";
import { SectionSubheading } from "@/components/ui/SectionSubheading";
import Aurora from "@/components/Aurora";

export default function ServicesCTA() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden bg-gray-900 border-t border-gray-800">
      <div className="absolute inset-0 z-0 opacity-20">
        <Aurora colorStops={["#4F46E5", "#ec4899", "#8b5cf6"]} speed={0.5} />
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-5xl text-center">
        <SectionSubheading
          text="Get Started"
          className="hidden lg:block mb-8 text-indigo-400"
          animated
        />
        <h2 className="font-montserrat text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to Scale Your Brand?
        </h2>
        <p className="font-inter text-gray-300 text-lg lg:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
          Start your digital transformation journey with a team that builds,
          scales, and grows your brand through technology and marketing
          excellence. Partner with Social Pulse Studios to unlock long-term
          business growth.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <BookCallButton
            text="Book Your Free Strategy Consultation"
            className="h-14 px-10 text-lg md:text-xl"
          />
        </div>
      </div>
    </section>
  );
}
