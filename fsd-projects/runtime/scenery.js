// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  background: {
    imageUrl: "images/backgrounds/image.png",
    loopWidth: 0,
    instances: [{ x: 0, y: 500, width: 1500, height: 500  }],
  },
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: -250, y: 380, width: 750, height: 400 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.webp",
    loopWidth: 1400,
    instances: [
      { x: 150, y: 530, width: 500, height: 345, speedX: -3 },
      { x: 500, y: 530, width: 500, height: 345, speedX: -3 },
      { x: 850, y: 530, width: 500, height: 300, speedX: -3 },
      { x: 1100, y: 530, width: 500, height: 345, speedX: -3 },
      { x: 1350, y: 530, width: 500, height: 285, speedX: -3 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 120, width: 200, height: 150, speedX: -4 },
      { x: 380, width: 200, height: 135, speedX: -4 },
      { x: 700, width: 200, height: 150, speedX: -4 },
      { x: 960, width: 200, height: 165, speedX: -4 },
      { x: 1210, width: 200, height: 140, speedX: -4 },
      { x: 1380, width: 200, height: 155, speedX: -4 },
    ],
  },
};
