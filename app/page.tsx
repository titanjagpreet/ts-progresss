import GlitchText from './components/Glitch';

export default function Home() {
  return (
    <div className='w-full h-screen bg-black flex items-center justify-center flex-col gap-10'>
      <GlitchText
        speed={2}
        enableShadows={true}
        enableOnHover={true}
        className='text-white text-[clamp(1.5rem,5vw,4rem)] font-black relative mx-auto select-none cursor-pointer font-mono'
      >
        Work in progress...                    
      </GlitchText>

      <GlitchText
        speed={2}
        enableShadows={true}
        enableOnHover={true}
        className='text-white text-[clamp(1.5rem,5vw,4rem)] font-black relative mx-auto select-none cursor-pointer font-mono'
      >
        Prediction Markets. Upgraded.
      </GlitchText>
    </div>
  );
}