const express = require("express");

const dotenv = require("dotenv");
dotenv.config();

const Sentry = require("./config/sentry");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./routes/routes");

const app = express();


// DATABASE
connectDB();


// MIDDLEWARE
app.use(cors({
  origin: [process.env.CLIENT_URL,process.env.NETWORK_URL],
  credentials: true,
}));

app.use(express.json());

app.use(
  "/uploads",
  express.static("uploads")
);

// SENTRY ERROR HANDLER
Sentry.setupExpressErrorHandler(app);

// ROUTES
routes(app);


// ROOT ROUTE
app.get("/", (req, res) => {
  res.send(
    "Developer Universe API Running"
  );
});


// TEST SENTRY
app.get("/test-sentry", (req, res,next) => {

  try {

    throw new Error(
      "Backend test error"
    );

  } catch (error) {

    next(error);
  }
});
app.get("/sentry-manual", async (req, res) => {

  try {

    throw new Error(
      "Manual sentry capture"
    );

  } catch (error) {

    Sentry.captureException(error);

    await Sentry.flush(2000);

    res.send(
      "Error sent to Sentry"
    );
  }
});



// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.log('Global error handler');
  
  // SEND ERROR TO SENTRY
  Sentry.captureException(err);

  console.error(err);

  res.status(500).json({
    message: "Server Error",
  });
});


// PORT
const PORT =
  process.env.PORT || 3000;


app.listen(PORT,"0.0.0.0", () => {

  console.log(
    `Server running on ${PORT}`
  );
});