import Grainient from '@/components/react-bits/Grainient';

/** React Bits Grainient (TS-TW): https://reactbits.dev/backgrounds/grainient
 * Portfolio treatment: a neutral charcoal field with quiet warm/cool undertones,
 * static grain and capped resolution. Reduced motion is handled by Grainient.
 */
export function PortfolioBackground() {
  return (
    <div className='portfolio-background' aria-hidden='true'>
      <Grainient
        colors={['#141619', '#1c2229', '#2d333b', '#29241f', '#141619']}
        angle={130} bands={1} speed={0.22} flow={0.75} scale={1.15}
        softness={1} silk={0.25} grainAmount={0.035} grainSize={1.3}
        grainAnimated={false} interactive={false} clickSwirl={false}
        intro={false} dpr={0.75}
      />
    </div>
  );
}
