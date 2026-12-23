let db;
module.exports = async (req,res) => {
  if (!process.env.MONGODB_URI || !process.env.GEMINI_API_KEY) {
    return res.status(503).json({message:'Live integrations disabled in demo mode'});
  }
  const url = new URL(req.url,'http://localhost');
  const route = url.pathname.startsWith('/api/') ? url.pathname.slice(5) : url.searchParams.get('route');
  if (!['sensor','sensor/latest','sensor/history','ai/analyze','ai/chat','alerts/test-email'].includes(route)) {
    return res.status(404).end();
  }
  url.searchParams.delete('route');
  req.url = '/api/' + route + url.search;
  process.env.LIVE_DASHBOARD = 'true';
  const app = require('../IoT-Water-Backend/server');
  const mongoose = require("../IoT-Water-Backend/config/mongoose");
  try {
    if (!db || mongoose.connection.readyState === 0) {
      db = mongoose.connect(process.env.MONGODB_URI,{maxPoolSize:5,serverSelectionTimeoutMS:5000});
    }
    await db;
  } catch {
    db = undefined;
    return res.status(503).json({message:'Database unavailable'});
  }
  return app(req,res);
};
