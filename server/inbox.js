import { openInbox } from "./store.js";
import { stripVTControlCharacters } from "node:util";

const inbox = openInbox();
let count = 0;
try {
  for (const { id, received_at, name, email, message } of inbox.list()) {
    const heading =
      "#" + id + " · " + received_at + " UTC · " + name + " <" + email + ">";
    console.log(stripVTControlCharacters(heading + "\n" + message + "\n"));
    count++;
  }
  if (!count) console.log("No messages yet.");
} finally {
  inbox.close();
}
