"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"


export function PagodaWebsite() {
  const [showStriker, setShowStriker] = useState(false)
  const [isPlayingXamHoi, setIsPlayingXamHoi] = useState(false)
  const [isPlayingNhacChuaLanh, setIsPlayingNhacChuaLanh] = useState(false)
  const bellAudioRef = useRef<HTMLAudioElement>(null)

  const playBellSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

    // Create oscillators for deep temple bell resonance
    const fundamental = audioContext.createOscillator()
    const harmonic2 = audioContext.createOscillator()
    const harmonic3 = audioContext.createOscillator()

    // Create gain nodes for each oscillator
    const fundamentalGain = audioContext.createGain()
    const harmonic2Gain = audioContext.createGain()
    const harmonic3Gain = audioContext.createGain()
    const masterGain = audioContext.createGain()

    // Connect oscillators to gain nodes
    fundamental.connect(fundamentalGain)
    harmonic2.connect(harmonic2Gain)
    harmonic3.connect(harmonic3Gain)

    fundamentalGain.connect(masterGain)
    harmonic2Gain.connect(masterGain)
    harmonic3Gain.connect(masterGain)
    masterGain.connect(audioContext.destination)

    // Set frequencies for deep temple bell (lower frequencies for deeper sound)
    fundamental.frequency.setValueAtTime(150, audioContext.currentTime) // Deep fundamental
    harmonic2.frequency.setValueAtTime(300, audioContext.currentTime) // Second harmonic
    harmonic3.frequency.setValueAtTime(450, audioContext.currentTime) // Third harmonic

    // Use sine waves for smoother, more bell-like tone
    fundamental.type = "sine"
    harmonic2.type = "sine"
    harmonic3.type = "sine"

    // Set initial volumes (fundamental strongest)
    fundamentalGain.gain.setValueAtTime(0.6, audioContext.currentTime)
    harmonic2Gain.gain.setValueAtTime(0.3, audioContext.currentTime)
    harmonic3Gain.gain.setValueAtTime(0.15, audioContext.currentTime)

    // Create natural bell decay (exponential fade)
    const decayTime = 4.0 // Longer decay for temple bell resonance
    fundamentalGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + decayTime)
    harmonic2Gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + decayTime)
    harmonic3Gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + decayTime)

    // Master volume control
    masterGain.gain.setValueAtTime(0.7, audioContext.currentTime)
    masterGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + decayTime)

    // Start all oscillators
    fundamental.start(audioContext.currentTime)
    harmonic2.start(audioContext.currentTime)
    harmonic3.start(audioContext.currentTime)

    // Stop all oscillators after decay
    fundamental.stop(audioContext.currentTime + decayTime)
    harmonic2.stop(audioContext.currentTime + decayTime)
    harmonic3.stop(audioContext.currentTime + decayTime)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/temple-interior-background.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        {/* Title */}
        <div className="text-center mb-20">
          <h1 className="text-7xl md:text-9xl font-bold text-white drop-shadow-2xl mb-6 text-balance tracking-wide">
            <span className="bg-gradient-to-b from-yellow-200 via-yellow-300 to-yellow-600 bg-clip-text text-transparent drop-shadow-lg">
              Chùa Trình
            </span>
          </h1>
          <div className="w-40 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto rounded-full drop-shadow-lg" />
        </div>

        {/* Interactive Elements */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-20 md:gap-40">
          {/* Bell - Tịnh Tâm */}
          <div className="flex flex-col items-center group">
            <div className="relative">
              <Button
                variant="ghost"
                size="lg"
                className="relative w-45 h-45 rounded-full bg-transparent hover:bg-white/10 transition-all duration-500 p-0 group-hover:scale-110 group-hover:drop-shadow-2xl"
                onMouseEnter={() => setShowStriker(true)}
                onMouseLeave={() => setShowStriker(false)}
                onClick={playBellSound}
              >
                  <img
                    src="/chuong.jpeg"
                    alt="Temple Bell"
                    className="w-40 h-40 object-cover rounded-full border-4 border-yellow-300 shadow-2xl transition-all duration-300 group-hover:brightness-110 group-hover:scale-105"
                />

                {/* Striker - appears on hover */}
                {showStriker && (
                  <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 animate-pulse">
                    <div className="w-16 h-3 bg-gradient-to-r from-amber-700 to-amber-900 rounded-full rotate-45 shadow-xl" />
                    <div className="w-4 h-4 bg-amber-900 rounded-full ml-10 -mt-1.5 shadow-xl" />
                  </div>
                )}
              </Button>

              <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>

            <p className="mt-6 text-white drop-shadow-2xl text-center font-semibold text-xl tracking-wide">
              <span className="bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 bg-clip-text text-transparent drop-shadow-lg text-2xl font-extrabold uppercase tracking-wider px-4 py-1 rounded-lg shadow-yellow-400/80 shadow-md">Tịnh Tâm</span>
            </p>
          </div>

          {/* Music Player - Xám Hối */}
          <div className="flex flex-col items-center group">
            <div className="relative">
              <Button
                variant="ghost"
                size="lg"
                className="w-45 h-45 rounded-full bg-transparent hover:bg-white/10 transition-all duration-500 p-0 group-hover:scale-110 group-hover:drop-shadow-2xl"
                onClick={() => setIsPlayingXamHoi(!isPlayingXamHoi)}
              >
                {!isPlayingXamHoi ? (
                  <img
                    src="/xamhoi.jpeg"
                    alt="Music Player"
                    className="w-40 h-40 object-cover rounded-full border-4 border-yellow-300 shadow-2xl transition-all duration-300 group-hover:brightness-110 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full">
                    {/* Audio-only YouTube embed (hidden) */}
                    <iframe
                      width="1"
                      height="1"
                      src="https://www.youtube.com/embed/OmIOYDDl4yY?autoplay=1&controls=0"
                      title="Buddhist Music"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="opacity-0 absolute"
                    />

                    <div className="w-16 h-16 mb-3 bg-gradient-to-br from-amber-200 to-amber-400 rounded-full flex items-center justify-center shadow-xl">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-amber-800"
                      >
                        <path d="M9 18V5l12-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="18" cy="16" r="3" />
                      </svg>
                    </div>

                    {/* Enhanced animated sound bars */}
                    <div className="flex justify-center items-center space-x-1.5">
                      <div className="w-1.5 h-4 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"></div>
                      <div
                        className="w-1.5 h-6 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-1.5 h-3 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-1.5 h-5 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.3s" }}
                      ></div>
                      <div
                        className="w-1.5 h-3 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                )}
              </Button>

              <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>

            <p className="mt-6 text-white drop-shadow-2xl text-center font-semibold text-xl tracking-wide">
              <span className="bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 bg-clip-text text-transparent drop-shadow-lg text-2xl font-extrabold uppercase tracking-wider px-4 py-1 rounded-lg shadow-yellow-400/80 shadow-md">
                {isPlayingXamHoi ? "Đang phát..." : "Xám Hối"}
              </span>
            </p>
          </div>
          {/* Music Player - Nhạc Chữa Lành */}
          <div className="flex flex-col items-center group">
            <div className="relative">
              <Button
                variant="ghost"
                size="lg"
                className="w-45 h-45 rounded-full bg-transparent hover:bg-white/10 transition-all duration-500 p-0 group-hover:scale-110 group-hover:drop-shadow-2xl"
                onClick={() => setIsPlayingNhacChuaLanh(!isPlayingNhacChuaLanh)}
              >
                {!isPlayingNhacChuaLanh ? (
                  <img
                    src="/nhacchualanh.jpg"
                    alt="Music Player"
                    className="w-40 h-40 object-cover rounded-full border-4 border-yellow-300 shadow-2xl transition-all duration-300 group-hover:brightness-110 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full">
                    {/* Audio-only YouTube embed (hidden) */}
                    <iframe
                      width="1"
                      height="1"
                      src="https://www.youtube.com/embed/j2ua5ZbfMfk?autoplay=1&controls=0"
                      title="Buddhist Music"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="opacity-0 absolute"
                    />

                    <div className="w-16 h-16 mb-3 bg-gradient-to-br from-amber-200 to-amber-400 rounded-full flex items-center justify-center shadow-xl">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-amber-800"
                      >
                        <path d="M9 18V5l12-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="18" cy="16" r="3" />
                      </svg>
                    </div>

                    {/* Enhanced animated sound bars */}
                    <div className="flex justify-center items-center space-x-1.5">
                      <div className="w-1.5 h-4 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"></div>
                      <div
                        className="w-1.5 h-6 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-1.5 h-3 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-1.5 h-5 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.3s" }}
                      ></div>
                      <div
                        className="w-1.5 h-3 bg-gradient-to-t from-amber-600 to-amber-400 rounded animate-pulse shadow-sm"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                )}
              </Button>

              <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>

            <p className="mt-6 text-white drop-shadow-2xl text-center font-semibold text-xl tracking-wide">
              <span className="bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 bg-clip-text text-transparent drop-shadow-lg text-2xl font-extrabold uppercase tracking-wider px-4 py-1 rounded-lg shadow-yellow-400/80 shadow-md">
                {isPlayingNhacChuaLanh ? "Đang phát..." : "Nhạc Chữa Lành"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
