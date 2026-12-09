import { narration, newLabel, showImage } from "@drincs/pixi-vn";
import scene45Theater from "./45-theater";

const scene42RoadC3 = newLabel("road-c3", [
    async () => {
        await showImage("bg", "road");

        narration.dialogue = `With one more day left, you choose the middle path and head out.`;
    },

    async (props) => await narration.jump(scene45Theater, props),
]);
export default scene42RoadC3;
