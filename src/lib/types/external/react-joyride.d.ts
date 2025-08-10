declare module "react-joyride" {
  import * as React from "react";

  export type Step = {
    target: string;
    title?: string;
    content?: React.ReactNode;
    placement?: "top" | "bottom" | "left" | "right" | "auto" | string;
    disableBeacon?: boolean;
  };

  export type CallBackProps = {
    status?: string;
    index: number;
    action?: string;
    type?: string;
  };

  export const STATUS: { FINISHED: string; SKIPPED: string };

  type StylesOptions = {
    options?: {
      zIndex?: number;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  };

  type LocaleOptions = {
    back?: string;
    close?: string;
    last?: string;
    next?: string;
    skip?: string;
    [key: string]: unknown;
  };

  const Joyride: React.ComponentType<{
    steps: Step[];
    run?: boolean;
    stepIndex?: number;
    continuous?: boolean;
    showSkipButton?: boolean;
    disableOverlayClose?: boolean;
    scrollToFirstStep?: boolean;
    styles?: StylesOptions;
    locale?: LocaleOptions;
    callback?: (data: CallBackProps) => void;
  }>;

  export default Joyride;
}
