import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene15MotelC1 from "./15-motel-c1";

const scene12McdonaldsPhoto = newLabel("mcdonalds-photo", [
    async () => {
        await showImage("bg", "img-12-mcdonalds-photo");

        await moveIn(
            "mcdonalds-polaroid",
            {
                value: "pol-12-mcdonalds",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `Before you head out, you decide to take a photo of the building.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("mcdonalds-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to go.`;
    },

    async (props) => await narration.jump(scene15MotelC1, props),
]);
export default scene12McdonaldsPhoto;
