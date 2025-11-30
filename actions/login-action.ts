"use server";
import loginValidation from "../validation/login-validation";

interface FormState {
    message: string;
    success: boolean;
    errors?: Record<string, string>;
    data?: any;
}
export default async function loginAction(_state: FormState, formData: FormData): Promise<FormState> {
    console.log(formData);
    const data = Object.fromEntries(formData);
    console.log(data);
    const validation = loginValidation.safeParse(data);
    console.log(validation);
    if (!validation.success) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of validation.error.issues) {
            const key = issue.path[0] as string;
            if (key) fieldErrors[key] = issue.message;
        }
        return {
            message: "Login failed",
            success: false,
            errors: fieldErrors,
        };
    }

    return {
        message: "Login successful",
        success: true,
        
    };
}
