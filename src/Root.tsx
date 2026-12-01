import { Composition, Folder } from "remotion";
import { DashLeadPromo } from "./DashLeadPromo";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Problem } from "./scenes/Scene2Problem";
import { Scene3Solution } from "./scenes/Scene3Solution";
import { Scene4Payoff } from "./scenes/Scene4Payoff";
import { Scene5Outro } from "./scenes/Scene5Outro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DashLeadPromo"
        component={DashLeadPromo}
        durationInFrames={2310}
        fps={60}
        width={1080}
        height={1920}
      />
      <Folder name="Scenes">
        <Composition
          id="Scene1Hook"
          component={Scene1Hook}
          durationInFrames={396}
          fps={60}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene2Problem"
          component={Scene2Problem}
          durationInFrames={663}
          fps={60}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene3Solution"
          component={Scene3Solution}
          durationInFrames={507}
          fps={60}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene4Payoff"
          component={Scene4Payoff}
          durationInFrames={456}
          fps={60}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene5Outro"
          component={Scene5Outro}
          durationInFrames={288}
          fps={60}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
