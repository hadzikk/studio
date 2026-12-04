import { useRef, useEffect } from "react"
import gsap from "gsap"

const WORDS = [
    "brutalist", 
    "architecture", 
    "studio",
]

const FORMATTED_LETTERS = WORDS.flatMap((word) =>
  word.split("").map((char, idx, arr) => ({
    char: idx === 0 ? char.toUpperCase() : char.toLowerCase(),
    isLastOfWord: idx === arr.length - 1,
  }))
)

/**
 * Props for the TextMarquee component.
 *
 * @interface TextMarqueeProps
 */
interface TextMarqueeProps {
  duration?: number
}

/**
 * A customized marquee text component that was done built using GSAP animation
 *
 * @returns A text marquee component.
 */
export default function TextMarquee({
  duration = 30
}: TextMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { yPercent: 0 },
        {
          yPercent: -50,
          duration,
          ease: "none",
          repeat: -1
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [duration])

  return (
    <div
      ref={containerRef}
      className="fixed top-0 right-0 h-screen w-20 overflow-hidden py-4 select-none"
    >
      <div ref={trackRef} className="flex flex-col w-full will-change-transform">
        <div className="flex flex-col items-center shrink-0">
          {FORMATTED_LETTERS.map((item, i) => (
            <div key={`a-${i}`} className="flex flex-col items-center shrink-0">
              <span className="py-1.5 font-bold font-secondary text-2xl leading-none shrink-0">
                {item.char}
              </span>
              {item.isLastOfWord && (
                <span
                  className="py-1.5 font-bold font-secondary text-xl leading-none opacity-60 shrink-0"
                  aria-hidden="true"
                >
                  *
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center shrink-0" aria-hidden="true">
          {FORMATTED_LETTERS.map((item, i) => (
            <div key={`b-${i}`} className="flex flex-col items-center shrink-0">
              <span className="py-1.5 font-bold font-secondary text-2xl leading-none shrink-0">
                {item.char}
              </span>
              {item.isLastOfWord && (
                <span
                  className="py-1.5 font-bold font-secondary text-xl leading-none opacity-60 shrink-0"
                  aria-hidden="true"
                >
                  *
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}