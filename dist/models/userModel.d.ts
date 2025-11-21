import { Document, Model } from "mongoose";
export interface UserDocument extends Document {
    name: string;
    email: string;
    password: string;
    matchPassword: (enteredPassword: string) => Promise<boolean>;
}
export declare const DOCUMENT_NAME = "User";
export declare const COLLECTION_NAME = "users";
declare const User: Model<UserDocument>;
export default User;
//# sourceMappingURL=userModel.d.ts.map