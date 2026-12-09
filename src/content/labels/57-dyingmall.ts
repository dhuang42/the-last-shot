import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene59DyingMallPhoto from "./59-dyingmall-photo";
import scene61RoadG from "./61-road-g";

const scene57DyingMall = newLabel("dyingmall", [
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
        await showImage("bg", "img-57-dyingmall");

        narration.dialogue = `As the sun sets, you drive past the local mall from your childhood.`;
    },

    async () => {
        narration.dialogue = `You see that it's nearly deserted, despite being open. Stores that should be filled with people look almost empty, like they're barely staying in business.`;
    },

    async () => {
        narration.dialogue = `You remember how often you used to come here back then, and how crowded it would get.`;
    },

    async () => {
        narration.dialogue = `Those days are long gone. It's probably only a matter of time before the mall closes down for good.`;
    },

    async () => {
        narration.dialogue = `Even though you haven't come here in many years, you'll be sad when that happens.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene59DyingMallPhoto, {}, { type: "jump" }),
            newChoiceOption("Leave", scene61RoadG, {}, { type: "jump" }),
        ];
    },
]);
export default scene57DyingMall;
