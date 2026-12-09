import { moveIn, moveOut, narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene61RoadG from "./61-road-g";

const scene59DyingMallPhoto = newLabel("dyingmall-photo", [
    async () => {
        await showImage("bg", "img-59-dyingmall-photo");

        await moveIn(
            "dyingmall-polaroid",
            {
                value: "pol-59-dyingmall",
                options: { xAlign: 0.5, yAlign: 0.25 },
            },
            { direction: "down", ease: "circInOut", type: "spring" },
        );

        narration.dialogue = `You photograph the lonely storefront.`;
    },

    async () => {
        narration.dialogue = `...`;
    },

    async () => {
        moveOut("dyingmall-polaroid", { direction: "right", duration: 0.5, delay: 0.05 });
        narration.dialogue = `Time to go.`;
    },

    async (props) => await narration.jump(scene61RoadG, props),
]);
export default scene59DyingMallPhoto;
