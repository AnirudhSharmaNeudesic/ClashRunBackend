import admin from "firebase-admin";
import fs from "fs";

const serviceaccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf-8")
);
admin.initializeApp({
  credential: admin.credential.cert(serviceaccount),
});
export default admin;