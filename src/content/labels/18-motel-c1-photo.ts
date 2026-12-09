import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene21MapC2 from "./21-map-c2";

const scene18MotelC1Photo = newLabel("motel-c1-photo", [
    async () => {
        await showImage("bg", "img-18-motel-c1-photo");

        await moveIn(
            "motel-c1-polaroid",
            {
                value: "pol-18-motel-c1",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `Before turning in, you take a picture of the big sign.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("motel-c1-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to sleep.`;
    },

    async (props) => await narration.jump(scene21MapC2, props),
]);
export default scene18MotelC1Photo;
