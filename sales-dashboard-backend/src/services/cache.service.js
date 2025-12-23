const redis = require('../config/redis');

exports.get = async (key) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

exports.set = async (key, value, ttl = 60) => {
  await redis.setEx(key, ttl, JSON.stringify(value));
};

exports.clearAnalytics = async () => {
  const keys = await redis.keys('analytics:*');
  if (keys.length) await redis.del(keys);
};
