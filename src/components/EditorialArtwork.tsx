import Grainient from '@/components/react-bits/Grainient';

/** A shared material, cropped differently by each page. Purely decorative. */
export function EditorialArtwork({ className = '' }: { className?: string }) {
  return (
    <div className={`editorial-artwork ${className}`} aria-hidden='true'>
      <Grainient
        colors={['#141619', '#57432e', '#b88e5c', '#e2b77e', '#f0ece4']}
        angle={125} bands={2} speed={0.35} flow={0.65} scale={0.8}
        softness={0.65} silk={0.6} grainAmount={0.09} grainSize={1.5}
        grainAnimated={false} interactive={false} clickSwirl={false}
        intro={false} dpr={1}
      />
      <div className='editorial-artwork-lines'><i /><i /><i /></div>
    </div>
  );
}
