import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { VirtualTourPlugin } from "@photo-sphere-viewer/virtual-tour-plugin";
import { MapPlugin } from "@photo-sphere-viewer/map-plugin";
import { CompassPlugin } from "@photo-sphere-viewer/compass-plugin";
import { GalleryPlugin } from "@photo-sphere-viewer/gallery-plugin";

const czech = {
    zoom: "Přiblížení",
    zoomOut: "Oddálit",
    zoomIn: "Přiblížit",
    moveUp: "Nahoru",
    moveDown: "Dolů",
    moveLeft: "Doleva",
    moveRight: "Doprava",
    description: "Popis",
    download: "Stáhnout",
    fullscreen: "Celá obrazovka",
    loading: "Načítání…",
    menu: "Nabídka",
    close: "Zavřít",
    twoFingers: "Posouvejte dvěma prsty",
    ctrlZoom: "Přibližujte kolečkem se stisknutým Ctrl",
    loadError: "Panorama se nepodařilo načíst",
};

// Stations generated code and assets rendered from https://k155cvut.github.io/ydpd/../assets/panorama/cviceni12/panorama/
const stations = [
    {
        id: "station1",
        panorama: "../assets/panorama/station1.jpg",
        thumbnail: "../assets/panorama/station1_thumbnail.jpg",
        name: "Hlavní vchod",
        map: { x: 471, y: 292 },
        links: [
            { nodeId: "station2", position: { yaw: "328deg", pitch: "0deg" } },
            { nodeId: "station6", position: { yaw: "240deg", pitch: "0deg" } },
        ],
        markers: [
            {
                id: "main_entrance",
                position: { yaw: "296.3deg", pitch: "3deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Hlavní vchod",
            },
        ],
    },
    {
        id: "station2",
        panorama: "../assets/panorama/station2.jpg",
        thumbnail: "../assets/panorama/station2_thumbnail.jpg",
        name: "Severní strana",
        map: { x: 420, y: 209 },
        links: [
            { nodeId: "station3", position: { yaw: "273deg", pitch: "0deg" } },
            { nodeId: "station1", position: { yaw: "148deg", pitch: "0deg" } },
        ],
    },
    {
        id: "station3",
        panorama: "../assets/panorama/station3.jpg",
        thumbnail: "../assets/panorama/station3_thumbnail.jpg",
        name: "Pokladna",
        map: { x: 330, y: 205 },
        links: [
            { nodeId: "station2", position: { yaw: "93deg", pitch: "0deg" } },
            { nodeId: "station4", position: { yaw: "248deg", pitch: "0deg" } },
            { nodeId: "station5", position: { yaw: "198deg", pitch: "0deg" } },
        ],
        markers: [
            {
                id: "cash_desk",
                position: { yaw: "196deg", pitch: "-2deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Pokladna",
            },
        ],
    },
    {
        id: "station4",
        panorama: "../assets/panorama/station4.jpg",
        thumbnail: "../assets/panorama/station4_thumbnail.jpg",
        name: "Kavárna",
        map: { x: 288, y: 221 },
        links: [
            { nodeId: "station3", position: { yaw: "68deg", pitch: "0deg" } },
            { nodeId: "station5", position: { yaw: "151deg", pitch: "0deg" } },
        ],
        markers: [
            {
                id: "coffee_shop",
                position: { yaw: "111deg", pitch: "-2deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Kavárna u divadla",
            },
        ],
    },
    {
        id: "station5",
        panorama: "../assets/panorama/station5.jpg",
        thumbnail: "../assets/panorama/station5_thumbnail.jpg",
        name: "Vstup pro zaměstnance",
        map: { x: 311, y: 262 },
        links: [
            { nodeId: "station3", position: { yaw: "18deg", pitch: "0deg" } },
            { nodeId: "station4", position: { yaw: "331deg", pitch: "0deg" } },
            { nodeId: "station6", position: { yaw: "119deg", pitch: "0deg" } },
        ],
        markers: [
            {
                id: "employee_entrance",
                position: { yaw: "18deg", pitch: "-2deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Vstup pro zaměstnance",
            },
        ],
    },
    {
        id: "station6",
        panorama: "../assets/panorama/station6.jpg",
        thumbnail: "../assets/panorama/station6_thumbnail.jpg",
        name: "Jižní strana",
        map: { x: 418, y: 323 },
        links: [
            { nodeId: "station5", position: { yaw: "299deg", pitch: "0deg" } },
            { nodeId: "station1", position: { yaw: "60deg", pitch: "0deg" } },
        ],
    },
];

const viewer = new Viewer({
    container: "viewer",
    defaultPitch: "10deg",
    defaultYaw: "295deg",
    defaultZoomLvl: 15,
    navbar: ["zoom", "move", "gallery", "markersList", "caption", "fullscreen"],
    lang: { ...czech, markersList: "Seznam značek", gallery: "Galerie", map: "Mapa", mapMaximize: "Zvětšit",
        mapMinimize: "Zmenšit", mapNorth: "Natočit k severu", mapReset: "Výchozí pohled" },
    plugins: [
        MarkersPlugin,
        [MapPlugin, {
            size: "20vh",
            position: "bottom left",
            defaultZoom: 60
        }],
        [CompassPlugin, {
            size: "110px",
            position: "top right"
        }],
        [GalleryPlugin, {
            thumbnailSize: { width: 160, height: 80 },
        }],
        [VirtualTourPlugin, {
            positionMode: "manual",
            renderMode: "3d",
            map: { imageUrl: "../assets/panorama/mapa.jpg", size: { width: 1024, height: 1024 } },
            nodes: stations,
            startNodeId: "station1",
        }],
    ],
});