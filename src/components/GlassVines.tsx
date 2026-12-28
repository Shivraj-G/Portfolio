import horizontalVine from '../../assets/vines/horizontal.png';
import leftCornersVine from '../../assets/vines/leftcorners.png';
import topRightCornerVine from '../../assets/vines/toprightcorner.png';
import './GlassVines.css';

export type GlassVinesVariant = 'home' | 'projects';

interface GlassVinesProps {
  variant: GlassVinesVariant;
}

export function GlassVines({ variant }: GlassVinesProps) {
  return (
    <div className={`glass-vines glass-vines--${variant}`} aria-hidden="true">
      {variant === 'home' && (
        <>
          <img
            src={topRightCornerVine}
            alt=""
            className="glass-vine glass-vine--home-tr"
            decoding="async"
          />
          <img
            src={leftCornersVine}
            alt=""
            className="glass-vine glass-vine--home-bl"
            decoding="async"
          />
        </>
      )}

      {variant === 'projects' && (
        <>
          <img
            src={horizontalVine}
            alt=""
            className="glass-vine glass-vine--projects-top"
            decoding="async"
          />
          <img
            src={horizontalVine}
            alt=""
            className="glass-vine glass-vine--projects-bottom"
            decoding="async"
          />
        </>
      )}
    </div>
  );
}
