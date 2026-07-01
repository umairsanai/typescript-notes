type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction) {
    console.log(`Moving ${direction}....`);
}

move("up");
move("right");
move("sideways");