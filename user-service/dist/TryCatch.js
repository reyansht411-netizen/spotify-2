const TryCatch = (handler) => {
    return async (req, res, next) => {
        try {
            await handler(req, res, next);
        }
        catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };
};
export default TryCatch;
// app.get("/data", async (req, res, next) => {
//     try {
//       const result = await fetchData();
//       res.json(result);
//     } catch (err) {
//       res.status(500).json({ message: err.message });
//     }
//   });
// app.get("/data", TryCatch(async (req, res) => {
//     const result = await fetchData();
//     res.json(result);
//   }));
