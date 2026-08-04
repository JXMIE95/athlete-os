import type { PainArea } from "../types/state";

export type PainActivationProtocol = {
  label: string;
  moderate: string[];
  severe: string[];
};

export const PAIN_ACTIVATION_PROTOCOLS: Record<
  PainArea,
  PainActivationProtocol
> = {
  shoulder: {
    label: "shoulder",
    moderate: [
      "wall-slide",
      "shoulder-cars",
      "band-pull-apart",
      "band-external-rotation",
      "scap-push-up",
      "rotator-cuff-external-rotation",
    ],
    severe: ["wall-slide", "band-pull-apart"],
  },
  upperBack: {
    label: "upper back",
    moderate: [
      "t-spine-rotation",
      "thoracic-windmill",
      "band-pull-apart",
      "scap-pull-up",
      "wall-slide",
    ],
    severe: ["t-spine-rotation", "band-pull-apart"],
  },
  lowerBack: {
    label: "lower back",
    moderate: ["bird-dog", "dead-bug", "squat-to-stand", "hip-cars", "plank"],
    severe: ["bird-dog", "dead-bug"],
  },
  neck: {
    label: "neck",
    moderate: [
      "neck-iso-flexion",
      "neck-iso-extension",
      "neck-iso-lateral",
    ],
    severe: ["neck-iso-flexion"],
  },
  hip: {
    label: "hip",
    moderate: [
      "hip-cars",
      "90-90-hip-switch",
      "half-kneeling-hip-flexor",
      "worlds-greatest-stretch",
    ],
    severe: ["hip-cars", "half-kneeling-hip-flexor"],
  },
  knee: {
    label: "knee",
    moderate: [
      "patellar-isometric",
      "spanish-squat",
      "tibialis-raise",
      "ankle-mobility-wall",
    ],
    severe: ["patellar-isometric", "tibialis-raise"],
  },
  ankle: {
    label: "ankle",
    moderate: [
      "ankle-cars",
      "ankle-mobility-wall",
      "tibialis-raise",
      "foot-intrinsic-raise",
    ],
    severe: ["ankle-cars", "tibialis-raise"],
  },
};

export const SEVERE_PAIN_THRESHOLD = 8;
export const MODERATE_PAIN_THRESHOLD = 1;

export const MODERATE_ACTIVATION_COUNT = 3;
export const SEVERE_ACTIVATION_COUNT = 1;
