import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { FlipButton } from "@/components/ui/FlipButton";
import Link from "next/link";
import { TypingText } from "@/components/ui/TypingText";

export default function ResumePage() {
    return (
        <div className="container mx-auto px-6 md:px-12 pt-8 md:pt-16">
            <FadeIn>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-20 gap-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-navy">
                        <TypingText text="RESUME" charSpeed={74} showCursor={false} />
                    </h1>
                    <FlipButton href="/cv.pdf" flipText="CLICK!">DOWNLOAD CV</FlipButton>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
                {/* Left Column: Contact / Skills / Education */}
                <div className="space-y-12">
                    <FadeIn delay={0.1}>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-secondary mb-6">Contact</h2>
                        <div className="text-gray-600 space-y-2">
                            <p>akram.aitdarhem@e-polytechnique.ma</p>
                            <p>+212-622-857-864</p>
                            <p>Morocco, Agadir</p>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-secondary mb-6">Languages</h2>
                        <ul className="text-gray-600 space-y-2">
                            <li>English</li>
                            <li>French</li>
                            <li>Arabic</li>
                        </ul>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-secondary mb-6">Skills</h2>
                        <ul className="text-gray-600 space-y-2 list-disc pl-4">
                            <li>C/C++ & Python</li>
                            <li>Flutter & Dart</li>
                            <li>JavaScript</li>
                            <li>Embedded Systems (ESP32, Arduino)</li>
                            <li>Raspberry Pi (Edge AI)</li>
                            <li>Power BI</li>
                            <li>IoT Solutions</li>
                        </ul>
                    </FadeIn>
                </div>

                {/* Right Column: Experience */}
                <div className="md:col-span-2 space-y-12">
                    <FadeIn delay={0.2}>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-secondary mb-8 border-b border-gray-200 pb-4">Education</h2>

                        {/* Education 1 */}
                        <div className="mb-10">
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                                <h3 className="text-2xl font-bold text-black">Engineering Cycle</h3>
                                <span className="text-gray-500 font-medium">2023 - Present</span>
                            </div>
                            <h4 className="text-lg text-secondary font-semibold mb-4">École Polytechnique d&apos;Agadir</h4>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Focusing on Electrical Engineering, Embedded Systems, and Industrial Automation.
                            </p>
                        </div>

                        {/* Education 2 */}
                        <div className="mb-10">
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                                <h3 className="text-2xl font-bold text-black">Baccalauréat</h3>
                                <span className="text-gray-500 font-medium">Till 2023</span>
                            </div>
                            <h4 className="text-lg text-secondary font-semibold mb-4">Alqalam</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Mathematical Sciences with a focus on Engineering Science.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
}
