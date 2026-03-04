const { createClient } = require("redis");

let redisClient;

async function initRedis() {

  redisClient = createClient({
    url: "redis://localhost:6379"
  });

  redisClient.on("error", (err) => {
    console.error("Redis error:", err);
  });

  await redisClient.connect();

  console.log("Redis connected");
}

function getRedis() {
  if (!redisClient) {
    throw new Error("Redis not initialized");
  }

  return redisClient;
}

module.exports = {
  initRedis,
  getRedis
};