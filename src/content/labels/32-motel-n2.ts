import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene35MotelN2Photo from "./35-motel-n2-photo";
import scene38MapN3 from "./38-map-n3";

const scene32MotelN2 = newLabel("motel-n2", [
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
        await showImage("bg", "img-32-motel-n2");

        narration.dialogue = `At night, you stop by an inn called "Comfort Suites."`;
    },

    async () => {
        narration.dialogue = `It's pretty large for a roadside inn and seems decent.`;
    },

    async () => {
        narration.dialogue = `You notice a somewhat cheesey animation under the sign wishing a guest Happy Birthday.`;
    },

    async () => {
        narration.dialogue = `Despite being buried under the grief and stress of your current situation, you crack a smile.`;
    },

    async () => {
        narration.dialogue = `You figure that it's actually quite thoughtful of them to recognize a guest's birthday.`;
    },

    async () => {
        narration.dialogue = `Happy Birthday, Sharron.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene35MotelN2Photo, {}, { type: "jump" }),
            newChoiceOption("Go to sleep", scene38MapN3, {}, { type: "jump" }),
        ];
    },
]);
export default scene32MotelN2;
