import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene20MapN2 from "./20-map-n2";

const scene17MotelN1Photo = newLabel("motel-n1-photo", [
    async () => {
        await showImage("bg", "img-17-motel-n1-photo");

        await moveIn(
            "motel-n1-polaroid",
            {
                value: "pol-17-motel-n1",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `Before going to bed, you decide to snap a photo of the sign.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("motel-n1-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to go to sleep.`;
    },

    async (props) => await narration.jump(scene20MapN2, props),
]);
export default scene17MotelN1Photo;
