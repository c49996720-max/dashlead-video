import type React from "react";
import { Track, useVideoConfig } from "remotion";
import { Backdrop } from "./components/Backdrop";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Problem } from "./scenes/Scene2Problem";
import { Scene3Solution } from "./scenes/Scene3Solution";
import { Scene4Payoff } from "./scenes/Scene4Payoff";
import { Scene5Outro } from "./scenes/Scene5Outro";

export const DashLeadPromo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <Backdrop />
      <Track name="Scenes">
        <Scene1Hook name="Scene 1 - Hook" from={0} durationInFrames={5 * fps} />
        <Scene2Problem
          name="Scene 2 - Problem"
          from={5 * fps}
          durationInFrames={6 * fps}
        />
        <Scene3Solution
          name="Scene 3 - Solution"
          from={11 * fps}
          durationInFrames={8 * fps}
        />
        <Scene4Payoff
          name="Scene 4 - Payoff"
          from={19 * fps}
          durationInFrames={6 * fps}
        />
        <Scene5Outro
          name="Scene 5 - Outro"
          from={25 * fps}
          durationInFrames={5 * fps}
        />
      </Track>
    </>
  );
};
