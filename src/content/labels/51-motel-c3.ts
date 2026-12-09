import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene52MotelC3Photo from "./52-motel-c3-photo";
// import scene38MapN3 from "./38-map-n3";

const scene51MotelC3 = newLabel("motel-c3", [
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
        await showImage("bg", "img-51-motel-c3");

        narration.dialogue = `You stay the night at a tacky-looking inn that's shaped like a castle.`;
    },

    async () => {
        narration.dialogue = `You are not a fan of the architecture or the decor.`;
    },

    async () => {
        narration.dialogue = `But there wasn't anywhere else to stay in the area, so you'll just have to make do with what you have.`;
    },

    async () => {
        narration.dialogue = `You wonder how many medieval castles back then had whirlpool tubs.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene52MotelC3Photo, {}, { type: "jump" }),
            // newChoiceOption("Go to sleep", scene38MapN3, {}, { type: "jump" }),
        ];
    },
]);
export default scene51MotelC3;
