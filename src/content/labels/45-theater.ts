import {
    narration,
    newChoiceOption,
    newLabel,
    showImage,
    showWithFade,
    Text,
    TextStyle,
} from "@drincs/pixi-vn";
import scene48TheaterPhoto from "./48-theater-photo";
import scene51MotelC3 from "./51-motel-c3";

const scene45Theater = newLabel("theater", [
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
        await showImage("bg", "img-45-theater");

        narration.dialogue = `As you walk back to your car after getting dinner, you pass by a historic movie theater.`;
    },

    async () => {
        narration.dialogue = `With the sun going down, the glow of the old-timey marquee lights the sidewalk in front of the building.`;
    },

    async () => {
        narration.dialogue = `As a movie lover, you find the glow oddly comforting.`;
    },

    async () => {
        narration.dialogue = `Your parents never took you to many movies when you were young.`;
    },

    async () => {
        narration.dialogue = `But when you got older, you loved watching as many films as you could.`;
    },

    async () => {
        narration.dialogue = `It was a way of getting out the house and of exploring a world beyond what your parents knew.`;
    },

    async () => {
        narration.dialogue = `You don't think they'll ever understand your love of movies and the arts.`;
    },

    async () => {
        narration.dialogue = `But maybe you don't need them to.`;
    },

    async () => {
        narration.dialogue = `...`;
        narration.choices = [
            newChoiceOption("Take a photo", scene48TheaterPhoto, {}, { type: "jump" }),
            newChoiceOption("Leave", scene51MotelC3, {}, { type: "jump" }),
        ];
    },
]);
export default scene45Theater;
