import "./ui/DigitalClock.css";

import { ReactElement, createElement } from "react";

import { DigitalClockComponent } from "./components/DigitalClock";
import { DigitalClockContainerProps } from "typings/DigitalClockProps";

export function DigitalClock(props: DigitalClockContainerProps): ReactElement {
    return (
        <DigitalClockComponent
            updateIntervalMs={props.updateIntervalMs}
            name={props.name}
            class={props.class}
            style={props.style}
            roundSeconds={props.roundSeconds}
        />
    );
}
