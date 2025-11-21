import  { Document, Model, Schema, model } from "mongoose"
import bcrypt from "bcryptjs";

export interface UserDocument extends Document {
  name: string
  email: string
  password: string
  matchPassword: (enteredPassword: string) => Promise<boolean>
}

export const DOCUMENT_NAME = "User"
export const COLLECTION_NAME = "users"

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

userSchema.methods.matchPassword = async function (enteredPassword : string) {
  return await bcrypt.compare(enteredPassword, this.password)
}

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next()   // IMPORTANT!!!
  }

  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})


const User : Model<UserDocument> = model<UserDocument>( DOCUMENT_NAME,  userSchema, COLLECTION_NAME)

export default User
