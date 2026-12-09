import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene32MotelN2 from "./32-motel-n2";

const scene29SuburbPhoto = newLabel("suburb-photo", [
    async () => {
        await showImage("bg", "img-29-suburb-photo");

        await moveIn(
            "suburb-polaroid",
            {
                value: "pol-29-suburb",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `You take a photo of one the many cookie-cutter buildings.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("suburb-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to go.`;
    },

    async (props) => await narration.jump(scene32MotelN2, props),
]);
export default scene29SuburbPhoto;
