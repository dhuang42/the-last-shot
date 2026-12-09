import { narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene26Suburb from "./26-suburb";

const scene20RoadN2 = newLabel("road-n2", [
    async () => {
        await showImage("bg", "road");

        narration.dialogue = `You choose the northern path and get back on the road.`;
    },

    async (props) => await narration.jump(scene26Suburb, props),
]);
export default scene20RoadN2;
