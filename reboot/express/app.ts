import express, {type NextFunction, type Express, type Request, type Response} from "express";
import errRoute from './routes/error.route.js'

const app: Express = express();

// error handler
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(error);

    res.status(500).json({
        error: "Internal Server Error"
    });
    res.end();
});

app.use("/err", errRoute)

app.use((req, res, next) => {
    console.log("Middleware 1");
    next();
});

app.use((req, res, next) => {
    console.log("Middleware 2");
    next();
});

app.get("/", (req, res) => {
    console.log("Handler");
    res.send("Hello");
});

// Route Parameters
app.get("/users/:id/posts/:post", (req,res) => {
		const userId = req.params.id;
		const userPostId = req.params.post;
		res.send(`User ${userId} has post ${userPostId}`);
});


app.listen(3000, () => {
    console.log("Server running at: http://localhost:3000");
});