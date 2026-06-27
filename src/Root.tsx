import React from "react";
import { Composition } from "remotion";
import { MythosVideo, TOTAL } from "./MythosVideo";
import { TrucoIAVideo, TOTAL_TRUCO } from "./TrucoIAVideo";
import { Slide, CAROUSEL_W, CAROUSEL_H, SLIDE_DUR } from "./carousel/Slide";
import { LATEST } from "./carousel/slides";
import { FPS, HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Slide"
        component={Slide}
        durationInFrames={SLIDE_DUR}
        fps={FPS}
        width={CAROUSEL_W}
        height={CAROUSEL_H}
        defaultProps={{ index: 0, post: LATEST }}
        calculateMetadata={({ props }) => ({
          durationInFrames: SLIDE_DUR,
          props,
        })}
      />
      <Composition
        id="TrucoIA"
        component={TrucoIAVideo}
        durationInFrames={TOTAL_TRUCO}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Mythos"
        component={MythosVideo}
        durationInFrames={TOTAL}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
