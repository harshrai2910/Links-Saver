const express = require("express");
const session = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(session);
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

const path = require("path");
const DB_path =
  "mongodb+srv://harsh9035:harsh9035@hrcoding.u37ia6x.mongodb.net/?appName=HRcoding";

app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

const store = new MongoDBStore({
  uri: DB_path,
  collection: "mySession",
});

app.use(
  session({
    secret: "hr coding",
    resave: false,
    saveUninitialized: false,
    store,
  }),
);

const rootdir = require("./utils/pathUtils");
app.use(express.static(path.join(rootdir, "public")));

const userRouter = require("./Routes/userRouter");
const authRouter = require("./Routes/authRouter");

app.use("/auth", authRouter);
app.use("/api/link", userRouter);

const PORT = 3000;
mongoose
  .connect(DB_path)
  .then(() => {
    console.log("connected to mongoDB");
    app.listen(PORT, () => {
      console.log(`server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("error while connecting to mongoose:", err);
  });
