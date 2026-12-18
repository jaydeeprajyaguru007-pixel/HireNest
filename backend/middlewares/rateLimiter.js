import redis from "../config/redis.js";

const rateLimiter = async (req, res, next) => {
    try {
        const ip = req.ip;
        const key = `rate_limit:${ip}`;
        const requests = await redis.incr(key);

        if (requests === 1) {
            await redis.expire(key, 60);
        } else if (requests > 15) {
            return res.status(429).json({
                message: "Too many requests. Please wait a minute and try again.",
                success: false
            });
        }
    } catch (error) {
        console.error("Rate limiter error:", error.message);
    }

    next();
};

export default rateLimiter;
