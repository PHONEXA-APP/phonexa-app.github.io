import { useEffect, useState } from 'react';
import avion from '../assets/images/avion.png';
import phonexa from '../assets/images/Phonexa.png';

export default function SplashScreen({ onAnimationEnd }: { onAnimationEnd: () => void }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 1500);
    const t2 = setTimeout(onAnimationEnd, 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onAnimationEnd]);

  return (
    <div className={`screen splash${leaving ? ' splash--leaving' : ''}`}>
      <div className="splash__logo">
        <img src={avion} alt="" className="splash__avion" />
        <img src={phonexa} alt="PHONEXA" className="splash__text" />
      </div>
    </div>
  );
}
