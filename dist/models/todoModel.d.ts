import mongoose, { Document, Model } from "mongoose";
export interface TodoDocument extends Document {
    user: mongoose.Types.ObjectId;
    title: string;
    description: string;
    status: string;
}
export declare enum Status {
    NotStarted = "not-started",
    InProgress = "in-progress",
    Done = "done"
}
export declare const DOCUMENT_NAME = "Todo";
export declare const COLLECTION_NAME = "todos";
declare const Todo: Model<TodoDocument>;
export default Todo;
//# sourceMappingURL=todoModel.d.ts.map