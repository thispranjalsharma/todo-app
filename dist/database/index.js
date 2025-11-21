import mongoose from "mongoose";
const dbURI = `mongodb+srv://pranjalsharma82ps_db_user:DackUKkJVvnGcEFg@cluster0.mdowpm3.mongodb.net/?appName=Cluster0`;
mongoose
    .connect(dbURI)
    .then(() => "MongoDB Connected")
    .catch(err => console.log(err));
//# sourceMappingURL=index.js.map