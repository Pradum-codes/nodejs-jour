import express from "express";
const router = express.Router();
router.get("/test", (req, res, next) => {
    const err = new Error("Somethig Broke.");
    next(err);
});
export default router;
