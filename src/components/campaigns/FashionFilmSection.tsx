import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { siteSettingsData } from '../../data/siteSettings';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

export function FashionFilmSection() {
  const { fashionFilm } = siteSettingsData;
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [frameIdx, setFrameIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % fashionFilm.frames.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [playing, fashionFilm.frames.length]);

  // Clean gentle ambient Web Audio chord when user unmutes during playback
  useEffect(() => {
    const stopAudio = () => {
      try {
        oscRef.current?.stop();
        oscRef.current?.disconnect();
      } catch {
        // Ignore
      }
      oscRef.current = null;
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
      audioCtxRef.current = null;
    };

    if (!playing || muted) {
      stopAudio();
      return;
    }

    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(196, ctx.currentTime); // Gentle warm G3 drone
      gain.gain.setValueAtTime(0.025, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioCtxRef.current = ctx;
      oscRef.current = osc;
    } catch {
      // Ignore browser autoplay restrictions
    }

    return stopAudio;
  }, [playing, muted]);

  const toggleFullscreen = async () => {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable in embedded frames
    }
  };

  const currentFrame = fashionFilm.frames[frameIdx] ?? fashionFilm.frames[0];

  return (
    <section className="bg-[#242122] text-[#F7F3ED] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Atelier Cinema"
            title={fashionFilm.title}
            subtitle={fashionFilm.subtitle}
            light
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Flanking Lifestyle Portrait */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="aspect-[3/4] overflow-hidden border border-[#B18A55]/35 opacity-80">
              <img
                src={fashionFilm.leftLifestyleImage}
                alt="Editorial column silhouette"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Central 16:9 Interactive Film Stage */}
          <div className="lg:col-span-8">
            <div
              ref={stageRef}
              className="relative aspect-video bg-[#171516] border border-[#B18A55]/50 p-1.5 sm:p-2 shadow-2xl"
            >
              {/* Gold Corner Details */}
              <span className="absolute -top-1 -left-1 h-5 w-5 border-t-2 border-l-2 border-[#B18A55]" aria-hidden="true" />
              <span className="absolute -top-1 -right-1 h-5 w-5 border-t-2 border-r-2 border-[#B18A55]" aria-hidden="true" />
              <span className="absolute -bottom-1 -left-1 h-5 w-5 border-b-2 border-l-2 border-[#B18A55]" aria-hidden="true" />
              <span className="absolute -bottom-1 -right-1 h-5 w-5 border-b-2 border-r-2 border-[#B18A55]" aria-hidden="true" />

              <div className="relative h-full w-full overflow-hidden bg-black">
                <img
                  key={currentFrame.image}
                  src={currentFrame.image}
                  alt={currentFrame.caption}
                  className={`h-full w-full object-cover object-[50%_22%] transition-transform duration-[3600ms] ease-out ${
                    playing ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#242122]/85 via-[#242122]/15 to-[#242122]/30"
                  aria-hidden="true"
                />

                {/* Top Film Metadata */}
                <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#DCCDBB]">
                  <span>{currentFrame.chapter}</span>
                  <span>
                    0{frameIdx + 1} / 0{fashionFilm.frames.length}
                  </span>
                </div>

                {/* Centre Play Overlay when paused */}
                {!playing && (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label="Play VAYRA editorial fashion film"
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#54202C]/90 border border-[#B18A55] text-[#F7F3ED] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-6 w-6 sm:h-7 sm:w-7 ml-0.5 fill-current" />
                    </span>
                  </button>
                )}

                {/* Bottom Controls & Story Caption */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-editorial text-lg sm:text-2xl text-[#F7F3ED]">
                        {currentFrame.caption}
                      </p>
                      <div className="mt-2 flex gap-1.5">
                        {fashionFilm.frames.map((f, i) => (
                          <button
                            key={f.chapter}
                            type="button"
                            onClick={() => setFrameIdx(i)}
                            aria-label={`Jump to ${f.chapter}`}
                            className={`h-1 transition-all ${
                              i === frameIdx ? 'w-8 bg-[#B18A55]' : 'w-4 bg-white/35 hover:bg-white/60'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        aria-label={playing ? 'Pause film' : 'Play film'}
                        className="flex h-9 w-9 items-center justify-center bg-[#242122]/85 border border-[#B18A55]/50 text-[#F7F3ED] hover:bg-[#54202C]"
                      >
                        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? 'Unmute ambient tone' : 'Mute ambient tone'}
                        className="flex h-9 w-9 items-center justify-center bg-[#242122]/85 border border-[#B18A55]/50 text-[#F7F3ED] hover:bg-[#54202C]"
                      >
                        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        aria-label="Toggle fullscreen view"
                        className="flex h-9 w-9 items-center justify-center bg-[#242122]/85 border border-[#B18A55]/50 text-[#F7F3ED] hover:bg-[#54202C]"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-[11px] text-[#DCCDBB]/70">
              {fashionFilm.caption}
            </p>
          </div>

          {/* Right Flanking Lifestyle Portrait */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="aspect-[3/4] overflow-hidden border border-[#B18A55]/35 opacity-80">
              <img
                src={fashionFilm.rightLifestyleImage}
                alt="Editorial heritage saree silhouette"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
