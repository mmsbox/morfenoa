import "./GlassOrb.css";

type GlassOrbProps = {
  stage: number;
};

function GlassOrb({ stage }: GlassOrbProps) {
  return <div className={`glass-orb glass-orb-${stage}`}></div>;
}

export default GlassOrb;
