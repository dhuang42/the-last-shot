import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene29SuburbPhoto from "./29-suburb-photo";
import scene32MotelN2 from "./32-motel-n2";

const scene26Suburb = newLabel("suburb", [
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
        await showImage("bg", "img-26-suburb");

        narration.dialogue = `Along the way, you drive past a sleepy suburban neighborhood.`;
    },

    async () => {
        narration.dialogue = `It seems like a pleasant place to live, even if the houses all look the same as far as the eye can see.`;
    },

    async () => {
        narration.dialogue = `You think about your childhood growing up in a suburb much like this one.`;
    },

    async () => {
        narration.dialogue = `You didn't mind living there, but you always felt like there was a wider world away from home.`;
    },

    async () => {
        narration.dialogue = `The regret of not moving away sooner still nags at you.`;
    },

    async () => {
        narration.dialogue = `Back then, you really needed space away from home. From your parents.`;
    },

    async () => {
        narration.dialogue = `It's a little ironic how you're now rushing back there as fast as you can.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene29SuburbPhoto, {}, { type: "jump" }),
            newChoiceOption("Leave", scene32MotelN2, {}, { type: "jump" }),
        ];
    },
]);
export default scene26Suburb;
