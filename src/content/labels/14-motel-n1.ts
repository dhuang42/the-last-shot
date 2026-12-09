import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene17MotelN1Photo from "./17-motel-n1-photo";
import scene20MapN2 from "./20-map-n2";

const scene14MotelN1 = newLabel("motel-n1", [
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
            stroke: { color: "#050046", width: 12, join: "round" },
            fontSize: 60,
            fontWeight: "lighter",
        });
        const text = new Text({
            text: t(`Later at night...`),
            style: skewStyle,
        });
        await showWithFade("bg", text);
        text.align = 0.5;
    },

    async () => {
        await showImage("bg", "img-14-motel-n1");

        narration.dialogue = `You pull into a dingy roadside motel called the "Americana Motel."`;
    },

    async () => {
        narration.dialogue = `"Americana..."`;
    },

    async () => {
        narration.dialogue = `Like many Americans, your parents were immigrants who came to this country in search of a better life.`;
    },

    async () => {
        narration.dialogue = `Though you doubt the "Americana Motel" was quite what they had in mind.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene17MotelN1Photo, {}, { type: "jump" }),
            newChoiceOption("Go to sleep", scene20MapN2, {}, { type: "jump" }),
        ];
    },
]);
export default scene14MotelN1;
