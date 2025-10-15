const express = require("express");
const users = require("./MOCK_DATA (1).json");
const { connectMongoDb } = require("./connection");
const userRouter = require("./routes/user");
const { logReqRes } = require("./Midllewares/index");
const app = express();
const PORT = 3000;
connectMongoDb("mongodb://127.0.0.1:27017/project-01").then(()=> console.log("Mongodb connected")).catch((err)=> console.log("errror"))
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

app.use("/api/users", userRouter);
app.listen(PORT, () => {
  console.log(`Listen on PORT:  ${PORT}`);
});
