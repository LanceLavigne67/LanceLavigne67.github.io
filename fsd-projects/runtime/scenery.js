// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 150, width: 99, height: 345, speedX: -3 },
      { x: 500, width: 99, height: 345, speedX: -3 },
      { x: 850, width: 99, height: 300, speedX: -3 },
      { x: 1100, width: 99, height: 345, speedX: -3 },
      { x: 1350, width: 99, height: 285, speedX: -3 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 120, width: 50, height: 150, speedX: -4 },
      { x: 380, width: 45, height: 135, speedX: -4 },
      { x: 700, width: 50, height: 150, speedX: -4 },
      { x: 960, width: 55, height: 165, speedX: -4 },
      { x: 1210, width: 45, height: 140, speedX: -4 },
      { x: 1380, width: 50, height: 155, speedX: -4 },
    ],
  },
};
