import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene51MotelC3 from "./51-motel-c3";

const scene48TheaterPhoto = newLabel("theater-photo", [
    async () => {
        await showImage("bg", "img-48-theater-photo");

        await moveIn(
            "theater-polaroid",
            {
                value: "pol-48-theater",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `You snap a photo of the marquee.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("theater-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to go.`;
    },

    async (props) => await narration.jump(scene51MotelC3, props),
]);
export default scene48TheaterPhoto;
