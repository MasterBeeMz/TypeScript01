export function sayHello(u) {
    console.log(`Hello ${u.name}, age ${u.age}`);
}
// main.ts 
import { sayHello } from "./user";
const me = { name: "Aphisit", age: 19 };
sayHello(me);
