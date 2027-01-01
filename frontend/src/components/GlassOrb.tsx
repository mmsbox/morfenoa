import GlassArt from "./GlassArt";
import "./GlassOrb.css";

type GlassOrbProps = {
  stage: number;
  quizId: number;
};

function GlassOrb({ stage, quizId }: GlassOrbProps) {
  const color = quizId % 8;
  return (
    <div className={`glass-orb glass-orb-${stage} glass-orb-color-${color}`}>
      {stage >= 3 && <GlassArt />}
    </div>
  );
}

export default GlassOrb;
