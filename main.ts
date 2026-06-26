import { z } from "zod";
import { fromZodError } from "zod-validation-error";



/**
 *! refine method: used to define your custom validation.
 const brandEmail = z.string().email().refine(val => val.endsWith("gmail.com"), {
      message: "Email must end with gmail.com"
});

const email = "khan@gmail.com";

console.log(brandEmail.parse(email));

 */


 /*
 * ****************** tarting point, Zod object************
const UserSchema = z.object({
    
    id: z.discriminatedUnion("status", [
        z.object({ status: z.literal("success"), data: z.string() }),
        z.object({status: z.literal("failed"), error: z.instanceof(Error)}),
    ]),


 id: z.union([z.string(), z.number()]),
     username: z.string().min(3), //.optional() , to make the field name option since by default all fields will be required
  age: z.number().gt(0).nullable(),
  birthDate: z.date(),
  isProgrammer: z.boolean(),
  hobby: z.enum(["Programming", "Weight Lfiting", "Boxing"]),
    friends: z.array(z.string()).nonempty(),
  coords: z.tuple([z.number(), z.number(), z.number()])
 
});

type User = z.infer<typeof UserSchema>;
*/


const UserSchema = z.object({
    username: z.string().min(3, "Min length must be 3"),
})
type User = z.infer<typeof UserSchema>;

const user = {
    username: "sd",
}

const result = UserSchema.safeParse(user);

if (!result.success) {
    console.log(fromZodError(result.error));
}

//console.log(UserSchema.parse(user))







/**
 * ! Promises
 * const PromiseSchema = z.promise(z.string());
const p = Promise.resolve("sjjdd");
console.log(PromiseSchema.parseAsync(p));
 */

/**
 * ! ....zod set.....
 const UserSet = z.set(z.number());

const user = new Set([1, 2, 3]);

console.log(UserSet.parse(user));
 */



/*
const user = {
    id: {status: "failed", error: "Failed to Run"}
} */

/*
!zod record
const UserMap = z.record(z.string(), z.string());

const user = {
    sjsjskd: "jdjjddk",
    kdkdkdk: "jdjdjdj",
} */
//console.log(UserMap.parse(user));

/**
 * !.....zod map......
 const UserMap2 = z.map(z.string(), z.object({ name: z.string() }));

const user = new Map([
    ["id-john", { name: "John" }],
    ["id-kyle", { name: "Kyle" }],
    
]);

console.log(UserMap2.parse(user));
 */


/*
UserSchema.shape.friends.element
    const user = {
  username: "wds",
  age: 24,
  birthDate: new Date(),
  isProgrammer: true,
    hobby: "Boxing",
    friends: ['kyle', 'julie'],
    coords: [1, 2, 3]
};
*/

//console.log(UserSchema.safeParse(user).success);
//console.log(UserSchema.safeParse(user));
//console.log(UserSchema.shape.age);

