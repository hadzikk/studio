import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

import TextMarquee from "../TextMarquee/TextMarquee"

/**
 * Config for the DEFAULT_PARTICLES element.
 * 
 * @interface ParticleConfig
 */
interface ParticleConfig {
    id: string;
    src: string;
    alt?: string;
    size?: number;
    top: string;
    left: string;
    floatX?: number;
    floatY?: number;
    duration?: number;
    delay?: number;
}

const DEFAULT_PARTICLES: ParticleConfig[] = [
  {
    id: "p1",
    src: "https://cdn.cosmos.so/99bba9b8-b1a8-412f-9584-c94179dc67f7?format=webp",
    alt: "Cosmos particle 1",
    size: 200,
    floatX: 16,
    floatY: 18,
    duration: 4.8,
    delay: 0,
    top: "20%",
    left: "10%",
},
{
    id: "p2",
    src: "https://cdn.cosmos.so/8b48844c-9fda-4d8a-87e7-bf396ddac76e?format=webp",
    alt: "Cosmos particle 3",
    size: 200,
    floatX: 12,
    floatY: 16,
    duration: 6.2,
    delay: 1.1,
    top: "56%",
    left: "20%",
   },
   {
    id: "p3",
    src: "https://cdn.cosmos.so/383f3a37-fcb6-438b-994f-98377f0ba05c?format=webp",
    alt: "Cosmos particle 2",
    size: 200,
    floatX: -16,
    floatY: -20,
    duration: 5.6,
    delay: 0.6,
    top: "38%",
    left: "78%",
    },
];

/**
 * Props fot the HeroSection component.
 * 
 * @interface HeroSectionProps
 */
interface HeroSectionProps {
    /**
     * 
     * 
     * @default DEFAULT_PARTICLES
     */
    items?: ParticleConfig[];
}

/**
 * A hero section component that appear for the first time end-user open the website.
 * 
 * @param items - an array of images metadata for GSAP animation that contains id, src, alt, size, floatX, floatY, duration, delay, etc..
 * @returns A hero section component.
 */
export default function HeroSection({
    items = DEFAULT_PARTICLES
}: HeroSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(
        () => {
            const elements = gsap.utils.toArray<HTMLImageElement>(
                ".particle",
                containerRef.current
            )

            elements.forEach((e, i) => {
                const config = items[i]
                if (!config) return

                gsap.to(e, {
                    x: config.floatX,
                    y: config.floatY,
                    duration: config.duration,
                    delay: config.delay,
                    ease: "sine.inOut",
                    repeat: -1,
                    yoyo: true,
                    force3D: true
                })
            })
        }, 
        { scope: containerRef, dependencies: [items] }
    )

    return (
        <div ref={containerRef} className="w-full h-screen relative">
            <TextMarquee />

            <div className="w-full h-full sticky flex justify-center items-center">
                <div>
                    {/* <span className="text-2xl font-secondary">We are...</span> */}
                    <h1 className="font-primary text-9xl text-center capitalize leading-none tracking-tigh">
                        brutalism
                        <br/>
                        studio 
                    </h1>
                </div>
            </div>
            {items.map((item) => (
                <img 
                    key={item.id}
                    src={item.src ? `${item.src}`: "/assets/cosmos_955374101.webp"} 
                    alt={item.alt ?? ""}
                    className="particle absolute will-change-transform rounded-sm"
                    style={{
                        top: item.top,
                        left: item.left,
                        width: item.size ? `${item.size}px` : undefined,
                        height: "auto",
                    }}
                />
            ))}
        </div>
    )
}