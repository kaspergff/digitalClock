import { ReactElement, createElement } from "react";

import { DigitalClockComponent } from "./components/DigitalClock";

export function preview(): ReactElement {
    return <DigitalClockComponent name={""} class={""} updateIntervalMs={0} roundSeconds={false} />;
}
export function getPreviewCss(): string {
    return require("./ui/DigitalClock.css");
}
