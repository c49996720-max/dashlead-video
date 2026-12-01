import type React from "react";
import { Audio } from "@remotion/media";
import { staticFile, Track } from "remotion";
import { Backdrop } from "./components/Backdrop";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Problem } from "./scenes/Scene2Problem";
import { Scene3Solution } from "./scenes/Scene3Solution";
import { Scene4Payoff } from "./scenes/Scene4Payoff";
import { Scene5Outro } from "./scenes/Scene5Outro";

export const DashLeadPromo: React.FC = () => {
  return (
    <>
      <Backdrop />
      <Track name="Scenes">
        <Scene1Hook name="Scene 1 - Hook" from={0} durationInFrames={396} />
        <Scene2Problem
          name="Scene 2 - Problem"
          from={396}
          durationInFrames={663}
        />
        <Scene3Solution
          name="Scene 3 - Solution"
          from={1059}
          durationInFrames={507}
        />
        <Scene4Payoff
          name="Scene 4 - Payoff"
          from={1566}
          durationInFrames={456}
        />
        <Scene5Outro
          name="Scene 5 - Outro"
          from={2022}
          durationInFrames={288}
        />
      </Track>
      <Track name="Audio">
        <Audio name="Voiceover" src={staticFile("voiceover.mp3")} />
      </Track>
    </>
  );
};
