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
import scene23RoadN2 from "./23-road-n2";

const scene21MapC2 = newLabel("map-c2", [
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

        narration.dialogue = `You wake up and check out. Eager to get going again, you take a look at your map.`;
    },

    async () => {
        narration.dialogue = `You have three paths before you. All of them will take you two days.`;
    },

    async () => {
        narration.dialogue = `Time to choose a route...`;
        narration.choices = [
            // newCloseChoiceOption as placeholder
            // use newChoiceOption once you've built the label for the path
            newChoiceOption("Take the route to the north", scene23RoadN2, {}, { type: "jump" }),
            newCloseChoiceOption("[UNAVAILABLE] Take the route in the middle"),
            newCloseChoiceOption("[UNAVAILABLE] Take the route to the south"),
        ];
    },
]);
export default scene21MapC2;
