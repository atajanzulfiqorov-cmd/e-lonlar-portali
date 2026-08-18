const viewCache = new Map();
const COOLDOWN_TIME = 60 * 60 * 1000;

const trackAdView = (req, res, next) => {
  const adId = req.params.id;
  const userIp = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  const cacheKey = `${userIp}_${adId}`;
  const lastViewTime = viewCache.get(cacheKey);
  const now = Date.now();

  if (lastViewTime && (now - lastViewTime < COOLDOWN_TIME)) {
    req.shouldIncrementView = false;
  } else {
    viewCache.set(cacheKey, now);
    req.shouldIncrementView = true;
  }

  next();
};

module.exports = { trackAdView };