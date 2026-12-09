import {
    narration,
    newChoiceOption,
    newCloseChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene42RoadC3 from "./42-road-c3";

const scene38MapN3 = newLabel("map-n3", [
    async ({ t }) => {
        narration.dialogue = undefined;
        const skewStyle = new TextStyle({
            fontFamily: "Arial",
            dropShadow: {
                alpha: 0.8,
                angle: 2.1,
                blur: 4,
                color: "0x111111",
                distance: 10,
            },
            fill: "#ffffff",
            stroke: { color: "#ff8800", width: 12, join: "round" },
            fontSize: 60,
            fontWeight: "lighter",
        });
        const text = new Text({
            text: t(`In the morning...`),
            style: skewStyle,
        });
        await showWithFade("bg", text);
        text.align = 0.5;
    },

    async () => {
        await showImage("bg", "map");

        narration.dialogue = `You check out of the inn and consult your map.`;
    },

    async () => {
        narration.dialogue = `Two paths are available to you. You'll arrive tomorrow evening.`;
    },

    async () => {
        narration.dialogue = `Time to choose a route...`;
        narration.choices = [
            // newCloseChoiceOption as placeholder
            // use newChoiceOption once you've built the label for the path
            newCloseChoiceOption("[UNAVAILABLE] Take the route to the north"),
            newChoiceOption("Take the route in the middle", scene42RoadC3, {}, { type: "jump" }),
        ];
    },
]);
export default scene38MapN3;
