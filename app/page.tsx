"use client"
import { useActionState } from "react";
import loginAction from "@/actions/login-action"; 
export default function Home() {
    const [state, action, isPending] = useActionState(loginAction, { message: "", success: false });
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <form action={action} className="flex flex-col gap-2 w-[350px]">
            <input type="text" name="email"  className="border border-zinc-300 rounded-md p-2"/>
            {state.errors?.email && <p className="text-red-500">{state.errors.email}</p>}
            <input type="password" name="password" className="border border-zinc-300 rounded-md p-2"/>
            {state.errors?.password && <p className="text-red-500">{state.errors.password}</p>}
            <button type="submit" disabled={isPending} className="bg-blue-500 text-white p-2 rounded-md">Login</button>
        </form>
    </div>
  );
}
