if (process.env.DEMO_MODE === 'true') require('./demo')
else require('./server').startServer()
