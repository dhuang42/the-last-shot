import generatedManifestJson from "@/assets/manifest.gen.json";
import { AUDIO_BUNDLE_NAME } from "@/constants";
import { secondPart } from "@/content/labels/second.label";
import { startLabel } from "@/content/labels/start.label";
import type { AssetsManifest } from "@drincs/pixi-vn";

/**
 * Manifest for the assets used in the game.
 * You can read more about the manifest here: https://pixijs.com/8.x/guides/components/assets#loading-multiple-assets
 */
export const manifest: AssetsManifest = {
    bundles: [
        ...generatedManifestJson.bundles,
        {
            name: AUDIO_BUNDLE_NAME,
            assets: [
                {
                    alias: "bgm_cheerful",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/audio/bgm_cheerful.wav",
                },
                {
                    alias: "sfx_whoosh",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/audio/sfx_whoosh.wav",
                },
            ],
        },

        // labels
        {
            name: startLabel.id,
            assets: [
                {
                    alias: "img-00-start",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/bg01-hallway.webp",
                },
            ],
        },
        {
            name: secondPart.id,
            assets: [
                {
                    alias: "bg02-dorm",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/bg02-dorm.webp",
                },
            ],
        },

        // backgrounds
        {
            name: "backgrounds",
            assets: [
                {
                    alias: "road",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/road.png",
                },
                {
                    alias: "road-dusk",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/road-dusk.png",
                },
                {
                    alias: "map",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/map.png",
                },
                {
                    alias: "img-00-start",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-00-start.png",
                },
                {
                    alias: "img-01-trunk",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-01-trunk.png",
                },
                {
                    alias: "img-02-polaroid",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-02-polaroid.png",
                },
                {
                    alias: "img-03-counter",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-03-counter.png",
                },
                {
                    alias: "img-09-mcdonalds",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-09-mcdonalds.png",
                },
                {
                    alias: "img-08-diner",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-08-diner.png",
                },
                {
                    alias: "img-11-diner-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-11-diner-photo.png",
                },
                {
                    alias: "img-12-mcdonalds-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-12-mcdonalds-photo.png",
                },
                {
                    alias: "img-14-motel-n1",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-14-motel-n1.png",
                },
                {
                    alias: "img-15-motel-c1",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-15-motel-c1.png",
                },
                {
                    alias: "img-17-motel-n1-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-17-motel-n1-photo.png",
                },
                {
                    alias: "img-18-motel-c1-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-18-motel-c1-photo.png",
                },
                {
                    alias: "img-26-suburb",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-26-suburb.png",
                },
                {
                    alias: "img-29-suburb-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-29-suburb-photo.png",
                },
                {
                    alias: "img-32-motel-n2",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-32-motel-n2.png",
                },
                {
                    alias: "img-35-motel-n2-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-35-motel-n2-photo.png",
                },
                {
                    alias: "img-45-theater",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-45-theater.png",
                },
                {
                    alias: "img-48-theater-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-48-theater-photo.png",
                },
                {
                    alias: "img-51-motel-c3",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-51-motel-c3.png",
                },
                {
                    alias: "img-54-motel-c3-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-54-motel-c3-photo.png",
                },
                {
                    alias: "img-57-dyingmall",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-57-dyingmall.png",
                },
                {
                    alias: "img-58-abandoneddiner",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-58-abandoneddiner.png",
                },
                {
                    alias: "img-59-dyingmall-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-59-dyingmall-photo.png",
                },
                {
                    alias: "img-60-abandoneddiner-photo",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-60-abandoneddiner-photo.png",
                },
                {
                    alias: "img-63-goodend",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-63-goodend.png",
                },
                {
                    alias: "img-64-badend",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/img-64-badend.png",
                },
            ],
        },

        // polaroids
        {
            name: "polaroids",
            assets: [
                {
                    alias: "pol-11-diner",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-11-diner.png",
                },
                {
                    alias: "pol-12-mcdonalds",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-12-mcdonalds.png",
                },
                {
                    alias: "pol-17-motel-n1",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-17-motel-n1.png",
                },
                {
                    alias: "pol-18-motel-c1",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-18-motel-c1.png",
                },
                {
                    alias: "pol-29-suburb",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-29-suburb.png",
                },
                {
                    alias: "pol-35-motel-n2",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-35-motel-n2.png",
                },
                {
                    alias: "pol-48-theater",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-48-theater.png",
                },
                {
                    alias: "pol-54-motel-c3",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-54-motel-c3.png",
                },
                {
                    alias: "pol-59-dyingmall",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-59-dyingmall.png",
                },
                {
                    alias: "pol-60-abandoneddiner",
                    src: "https://raw.githubusercontent.com/dhuang42/the-last-shot/refs/heads/main/.github/images/pol-60-abandoneddiner.png",
                },
            ],
        },

        // characters
        {
            name: "fm01",
            assets: [
                {
                    alias: "fm01-body",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-body.webp",
                },
                {
                    alias: "fm01-eyes-grin",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-eyes-grin.webp",
                },
                {
                    alias: "fm01-eyes-smile",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-eyes-smile.webp",
                },
                {
                    alias: "fm01-eyes-soft",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-eyes-soft.webp",
                },
                {
                    alias: "fm01-eyes-upset",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-eyes-upset.webp",
                },
                {
                    alias: "fm01-eyes-wow",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-eyes-wow.webp",
                },
                {
                    alias: "fm01-mouth-grin00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-grin00.webp",
                },
                {
                    alias: "fm01-mouth-serious00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-serious00.webp",
                },
                {
                    alias: "fm01-mouth-serious01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-serious01.webp",
                },
                {
                    alias: "fm01-mouth-smile00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-smile00.webp",
                },
                {
                    alias: "fm01-mouth-smile01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-smile01.webp",
                },
                {
                    alias: "fm01-mouth-soft00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-soft00.webp",
                },
                {
                    alias: "fm01-mouth-soft01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-soft01.webp",
                },
                {
                    alias: "fm01-mouth-upset00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-upset00.webp",
                },
                {
                    alias: "fm01-mouth-upset01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-upset01.webp",
                },
                {
                    alias: "fm01-mouth-wow01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm01/fm01-mouth-wow01.webp",
                },
            ],
        },
        {
            name: "fm02",
            assets: [
                {
                    alias: "fm02-body",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-body.webp",
                },
                {
                    alias: "fm02-eyes-bawl",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-eyes-bawl.webp",
                },
                {
                    alias: "fm02-eyes-joy",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-eyes-joy.webp",
                },
                {
                    alias: "fm02-eyes-nervous",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-eyes-nervous.webp",
                },
                {
                    alias: "fm02-eyes-smile",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-eyes-smile.webp",
                },
                {
                    alias: "fm02-eyes-upset",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-eyes-upset.webp",
                },
                {
                    alias: "fm02-eyes-wow",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-eyes-wow.webp",
                },
                {
                    alias: "fm02-mouth-cry01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-cry01.webp",
                },
                {
                    alias: "fm02-mouth-nervous00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-nervous00.webp",
                },
                {
                    alias: "fm02-mouth-nervous01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-nervous01.webp",
                },
                {
                    alias: "fm02-mouth-smile00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-smile00.webp",
                },
                {
                    alias: "fm02-mouth-smile01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-smile01.webp",
                },
                {
                    alias: "fm02-mouth-upset00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-upset00.webp",
                },
                {
                    alias: "fm02-mouth-upset01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-upset01.webp",
                },
                {
                    alias: "fm02-mouth-wow01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/fm02/fm02-mouth-wow01.webp",
                },
            ],
        },
        {
            name: "m01",
            assets: [
                {
                    alias: "m01-body",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-body.webp",
                },
                {
                    alias: "m01-eyes-annoy",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-eyes-annoy.webp",
                },
                {
                    alias: "m01-eyes-concern",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-eyes-concern.webp",
                },
                {
                    alias: "m01-eyes-cry",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-eyes-cry.webp",
                },
                {
                    alias: "m01-eyes-grin",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-eyes-grin.webp",
                },
                {
                    alias: "m01-eyes-smile",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-eyes-smile.webp",
                },
                {
                    alias: "m01-eyes-wow",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-eyes-wow.webp",
                },
                {
                    alias: "m01-mouth-annoy00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-annoy00.webp",
                },
                {
                    alias: "m01-mouth-annoy01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-annoy01.webp",
                },
                {
                    alias: "m01-mouth-concern00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-concern00.webp",
                },
                {
                    alias: "m01-mouth-concern01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-concern01.webp",
                },
                {
                    alias: "m01-mouth-cry00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-cry00.webp",
                },
                {
                    alias: "m01-mouth-cry01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-cry01.webp",
                },
                {
                    alias: "m01-mouth-grin00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-grin00.webp",
                },
                {
                    alias: "m01-mouth-neutral00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-neutral00.webp",
                },
                {
                    alias: "m01-mouth-neutral01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-neutral01.webp",
                },
                {
                    alias: "m01-mouth-smile00",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-smile00.webp",
                },
                {
                    alias: "m01-mouth-smile01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-smile01.webp",
                },
                {
                    alias: "m01-mouth-wow01",
                    src: "https://pub-72ff059a2c6642fb9eab15df80fb3b45.r2.dev/breakdown/m01/m01-mouth-wow01.webp",
                },
            ],
        },
    ],
};
