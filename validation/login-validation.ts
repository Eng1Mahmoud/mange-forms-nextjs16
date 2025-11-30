import zod from "zod";

const loginValidation = zod.object({
    email: zod.string().pipe(zod.email("Please enter a valid email").min(1, "Email is required")),
    password: zod.string().min(8, "Password must be at least 8 characters long").max(32, "Password must be at most 32 characters long"),
});

export default loginValidation;
