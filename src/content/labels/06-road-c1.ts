import { narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene09Mcdonalds from "./09-mcdonalds";

const scene06RoadC1 = newLabel("road-c1", [
    async () => {
        await showImage("bg", "road");

        narration.dialogue = `You choose the middle path and hit the road.`;
    },

    async (props) => await narration.jump(scene09Mcdonalds, props),
]);
export default scene06RoadC1;
