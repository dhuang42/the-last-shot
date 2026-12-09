import { narration, newLabel, showImage, showWithFade, Text, TextStyle } from "@drincs/pixi-vn";

const scene63GoodEnd = newLabel("goodend", [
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
            text: t(`Welcome home...`),
            style: skewStyle,
        });
        await showWithFade("bg", text);
        text.align = 0.5;
    },

    async () => {
        await showImage("bg", "img-63-goodend");

        narration.dialogue = `After what feels like the longest journey of your life, you finally make it back home.`;
    },

    async () => {
        narration.dialogue = `Your mom answers the door, relieved to see you've made it. You notice she has tears in her eyes.`;
    },

    async () => {
        narration.dialogue = `She takes you to your dad, who's lying in bed. He's still hanging on, but just barely.`;
    },

    async () => {
        narration.dialogue = `He can't talk and hardly notices you. Given his current state, you can't really blame him.`;
    },

    async () => {
        narration.dialogue = `You try to show him the polaroids you took on the way here. He takes them in his hand, but doesn't look at them.`;
    },

    async () => {
        narration.dialogue = `You've had such a messy relationship growing up with him. He wasn't there for you in the way you needed him to be, and he never fully approved of the life you went on to live.`;
    },

    async () => {
        narration.dialogue = `There's so much you still want to say to him, and so many things that will remain unresolved forever.`;
    },

    async () => {
        narration.dialogue = `But right now, none of that matters to you. You're just glad you could be here with him in his final moments.`;
    },

    async () => {
        narration.dialogue = `You have to assume that he's glad too.`;
    },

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
            text: t(`Fin.`),
            style: skewStyle,
        });
        await showWithFade("bg", text);
        text.align = 0.5;
    },
]);
export default scene63GoodEnd;
