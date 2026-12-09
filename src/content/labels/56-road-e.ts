import { narration, newLabel, showImage, showWithFade, Text, TextStyle } from "@drincs/pixi-vn";
import scene57DyingMall from "./57-dyingmall";

const scene56RoadE = newLabel("road-e", [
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
        narration.dialogue = `Eager to get going, you wake up early and hurriedly check out.`;
    },

    async () => {
        await showImage("bg", "road");

        narration.dialogue = `You get back on the road for the final stretch.`;
    },

    async () => {
        narration.dialogue = `You still have a long way go, even in spite of the fact that you'll get home today.`;
    },

    async (props) => await narration.jump(scene57DyingMall, props),
]);
export default scene56RoadE;
