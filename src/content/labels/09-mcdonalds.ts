import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene12McdonaldsPhoto from "./12-mcdonalds-photo";
import scene15MotelC1 from "./15-motel-c1";

const scene09Mcdonalds = newLabel("mcdonalds", [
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
            text: t(`Down the road...`),
            style: skewStyle,
        });
        await showWithFade("bg", text);
        text.align = 0.5;
    },

    async () => {
        await showImage("bg", "img-09-mcdonalds");

        narration.dialogue = `Not long after setting off, you realize you're hungry and pull into a McDonald's on the side of the road.`;
    },

    async () => {
        narration.dialogue = `As you wait for your order, you start thinking of all the times your parents took you to McDonald's.`;
    },

    async () => {
        narration.dialogue = `They would talk endlessly about how the food was bad for you, but they'd still treat you to McDonald's from time to time.`;
    },

    async () => {
        narration.dialogue = `It was one of the few things they indulged you on, because they knew you really enjoyed coming here.`;
    },

    async () => {
        narration.dialogue = `Of course, as an adult, the joy of eating fast food is mostly gone. It's now more of a convenient means to an end.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene12McdonaldsPhoto, {}, { type: "jump" }),
            newChoiceOption("Leave", scene15MotelC1, {}, { type: "jump" }),
        ];
    },
]);
export default scene09Mcdonalds;
