import { moo } from "./moo.js"
import { say } from "./node_modules/cowsay/index.js"

const name = "boot.dev";
console.log(say({ text: `${moo(name)}` }));
