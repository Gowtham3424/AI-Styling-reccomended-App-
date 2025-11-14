
export enum AppStep {
  Welcome,
  Capture,
  Details,
  Preferences,
  Results,
}

export interface UserDetails {
  height: string;
  bodyShape: string;
  skinTone: string;
}

export interface StylePreferences {
  occasion: string;
  style: string;
  colorPalette: string;
}

export interface StyleTips {
    stylingTips: string[];
    healthTips: string[];
}
