import mongoose, { Document, Model, Schema } from "mongoose"


export interface TodoDocument extends Document {
  user: mongoose.Types.ObjectId
  title: string
  description: string
  status: string
}

export enum Status {
  NotStarted = "not-started",
  InProgress = "in-progress",
  Done = "done",
}

export const DOCUMENT_NAME = "Todo"
export const COLLECTION_NAME = "todos"

const todoModel = new Schema<TodoDocument>(
  {
    user: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
      default: Status.NotStarted,
      enum: Object.values(Status)
    },
  },
  {
    timestamps: true,
  }
)

const Todo : Model<TodoDocument> = mongoose.model<TodoDocument>( DOCUMENT_NAME, todoModel , COLLECTION_NAME)

export default Todo
