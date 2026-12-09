import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene38MapN3 from "./38-map-n3";

const scene35MotelN2Photo = newLabel("motel-n2-photo", [
    async () => {
        await showImage("bg", "img-35-motel-n2-photo");

        await moveIn(
            "motel-n2-polaroid",
            {
                value: "pol-35-motel-n2",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `You wait for the other animations to cycle through and snap a photo of the birthday animation at just the right time.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("motel-n2-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to go sleep.`;
    },

    async (props) => await narration.jump(scene38MapN3, props),
]);
export default scene35MotelN2Photo;
