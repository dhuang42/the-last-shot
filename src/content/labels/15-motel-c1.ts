import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene18MotelC1Photo from "./18-motel-c1-photo";
import scene21MapC2 from "./21-map-c2";

const scene15MotelC1 = newLabel("motel-c1", [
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
        await showImage("bg", "img-15-motel-c1");

        narration.dialogue = `You decide to pull over and stay the night a place that's called the "Post Road Inn Motel, according to the large sign out front.`;
    },

    async () => {
        narration.dialogue = `You think the place is western themed, but you can't tell if it's supposed to be an inn or a motel.`;
    },

    async () => {
        narration.dialogue = `Can it be both? You're not sure you even know the difference.`;
    },

    async () => {
        narration.dialogue = `It's possible you'll lose sleep over this.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene18MotelC1Photo, {}, { type: "jump" }),
            newChoiceOption("Go to sleep", scene21MapC2, {}, { type: "jump" }),
        ];
    },
]);
export default scene15MotelC1;
