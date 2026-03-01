import { SelectedWorks } from "@/components/ui/SelectedWorks";
import { FadeIn } from "@/components/ui/FadeIn";
import { FlipButton } from "@/components/ui/FlipButton";
import { TypingText } from "@/components/ui/TypingText";
import { HeroVideo } from "@/components/ui/HeroVideo";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero wrapper — full viewport width so video isn't clipped by the container */}
      <div className="relative min-h-screen">
        <HeroVideo />

        {/* Text content stays inside the container */}
        <section className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-16 pt-8 md:pt-16 min-h-screen overflow-visible">
          {/* Text Content */}
          <div className="flex-1 order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-left">
            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
                <TypingText
                  text="HI, I'M AKRAM."
                  charSpeed={74}
                  showCursor={false}
                  lineBreakAt={8}
                  colorSplitAt={8}
                />
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} className="max-w-xl">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-3">
                <TypingText
                  text="Electrical Engineering student who designs and builds real-world IoT systems, Edge AI pipelines, and embedded solutions — from circuit to cloud."
                  charSpeed={12}
                  delay={1500}
                  showCursor={false}
                />
              </p>
              <p className="text-base md:text-lg text-navy font-semibold leading-relaxed mb-8">
                <TypingText
                  text="Currently seeking a Summer 2026 Engineering Internship."
                  charSpeed={18}
                  delay={4200}
                  showCursor={true}
                  keepCursor={false}
                />
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="flex gap-4">
              <FlipButton href="/resume">RESUME</FlipButton>
              <FlipButton href="/projects" variant="primary">PROJECTS</FlipButton>
            </FadeIn>
          </div>
        </section>
      </div>

      {/* Carousel Section */}
      <section className="w-full bg-gray-50/50 py-10 md:py-16 border-t border-gray-100">
        <div className="w-full px-4 md:px-6 lg:px-10 mb-6 md:mb-10">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold tracking-wide uppercase text-center md:text-left">
              <TypingText text="Selected Works" charSpeed={74} showCursor={false} startOnVisible />
            </h2>
          </FadeIn>
        </div>
        <FadeIn delay={0.2} direction="up" className="w-full">
          <SelectedWorks />
        </FadeIn>
      </section>
    </div>
  );
}
