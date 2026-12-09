import { narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene63GoodEnd from "./63-goodend";

const scene61RoadG = newLabel("road-g", [
    async () => {
        await showImage("bg", "road-dusk");

        narration.dialogue = `You're not too far away by now, but somehow the road ahead still feels endless.`;
    },

    async () => {
        narration.dialogue = `You keep moving forward, anxious to get back.`;
    },

    async (props) => await narration.jump(scene63GoodEnd, props),
]);
export default scene61RoadG;
