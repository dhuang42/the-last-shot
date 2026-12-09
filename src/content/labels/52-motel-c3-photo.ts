import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
// import scene38MapN3 from "./38-map-n3";

const scene52MotelC3Photo = newLabel("motel-c2-photo", [
    async () => {
        await showImage("bg", "img-54-motel-c3-photo");

        await moveIn(
            "motel-c3-polaroid",
            {
                value: "pol-54-motel-c3",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `You decide to photograph the tacky tower. At least it's unique?`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("motel-c3-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to sleep.`;
    },

    // async (props) => await narration.jump(scene38MapN3, props),
]);
export default scene52MotelC3Photo;
