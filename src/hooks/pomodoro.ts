import { useState } from "react";

export interface Stopwatch {
  toggle: () => void;
  reset: () => void;
}
