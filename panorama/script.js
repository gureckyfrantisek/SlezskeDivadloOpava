import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { VirtualTourPlugin } from "@photo-sphere-viewer/virtual-tour-plugin";
import { MapPlugin } from "@photo-sphere-viewer/map-plugin";
import { CompassPlugin } from "@photo-sphere-viewer/compass-plugin";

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

const stations = [
    {
        id: "kostel",
        panorama: "../assets/panorama/p1_kostel.jpg",
        name: "Před kostelem",
        map: { x: 320, y: 400 },
        caption: "Náměstí před kostelem sv. Bartoloměje",
        links: [
            { nodeId: "park", position: { yaw: "16deg", pitch: "0deg" } },
            { nodeId: "breh", position: { yaw: "253deg", pitch: "0deg" } },
        ],
        markers: [
            {
                id: "kostel",
                position: { yaw: "3deg", pitch: "7deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Kostel sv. Bartoloměje",
                content: "<h2>Kostel sv. Bartoloměje</h2>" +
                            "<p>Podle dostupných pramenů postaven roku 1277, v roce 1530 pozdně goticky přestavěn. " +
                            "Věž byla přestavěna roku 1870, interiér je barokní.</p>" +
                            "<img src=\"../assets/panorama/kostel_letecky.jpg\" style=\"width:100%\">",
            },
            {
                id: "vez",
                position: { yaw: "7deg", pitch: "30deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Věž kostela – přestavěna roku 1870",
            },
            {
                id: "presbytar",
                position: { yaw: "20deg", pitch: "5deg" },
                html: "<span class=\"marker\">i</span>",
                anchor: "center center",
                tooltip: "Presbytář – východní část kostela s hlavním oltářem",
            },
        ],
    },
    {
        id: "park",
        panorama: "../assets/panorama/p2_park.jpg",
        name: "Park s rybníčkem",
        map: { x: 370, y: 230 },
        caption: "Park na náměstí",
        links: [
            { nodeId: "kostel", position: { yaw: "196deg", pitch: "0deg" } },
            { nodeId: "breh", position: { yaw: "217deg", pitch: "0deg" } },
        ],
    },
    {
        id: "breh",
        panorama: "../assets/panorama/p3_breh.jpg",
        name: "Břeh Lipna",
        map: { x: 220, y: 430 },
        caption: "Pod kostelem na břehu Lipenské nádrže",
        links: [
            { nodeId: "kostel", position: { yaw: "73deg", pitch: "0deg" } },
            { nodeId: "park", position: { yaw: "37deg", pitch: "0deg" } },
        ],
    },
]

const viewer = new Viewer({
    container: "viewer",
    defaultPitch: "5deg",
    defaultZoomLvl: 30,
    navbar: ["zoom", "move", "markersList", "caption", "fullscreen"],
    lang: { ...czech, markersList: "Seznam značek", map: "Mapa", mapMaximize: "Zvětšit",
        mapMinimize: "Zmenšit", mapNorth: "Natočit k severu", mapReset: "Výchozí pohled" },
    plugins: [
        MarkersPlugin,
        [MapPlugin, { size: "220px", position: "bottom left", defaultZoom: 60 }],
        [CompassPlugin, { size: "110px", position: "top right" }],
        [VirtualTourPlugin, {
            positionMode: "manual",
            renderMode: "3d",
            map: { imageUrl: "../assets/panorama/mapa.jpg" },
            nodes: stations,
            startNodeId: "kostel",
        }],
    ],
});