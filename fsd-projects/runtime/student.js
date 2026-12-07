function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for (var layer of Object.values(scenery)) {
  for (var instance of layer.instances) {
    instance.x -= currentLevel.speed * (instance.scrollFactor ?? 0);
    if (layer.loopWidth > 0 && instance.x + instance.width < 0){
      instance.x += layer.loopWidth;
    }
  }
}
}
function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for (var object of currentLevel.gameObjects) {
    create(object);
  }
} 

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if (obj.type === "obsacle"){
    makeObsacle(obj);
  } else if (obj.type === "enemy"){
    makeEnemy(obj);
  }else if (obj.type === "powerup"){
    makePowerup(obj);
  } else if (obj.type === "platform"){
    makePlatform(obj);
  } else if (obj.type === "goal"){
    makeGoal(obj);
  }
}
function filterObjects() {
  // TODO 5: Return only the game objects of the specified type
  return gameObjects.filter((obj) => obj.type === type);
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
for (var object of objectList) {
  object.x += object.speedX - currentLevel.speed;
  if (object.type !== "goal" && object.x + object.width < 0){
    object.toRemove = true
  }
}
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
  for (let i = 0; i < handleProjectileCollisions.length; i++) {
    var projectile = projectiles[i];
    if (projectile.toRemove) continue;

    for (let j = 0; j < gameObjects.length; j++) {
      var obj = gameObjects[i];
      if (!obj.toRemove && isCollectingWithProjectile(obj, projectile)) {
        handleProjectileObjectCollision(i, j)
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
