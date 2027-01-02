"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  const [serverError, setServerError] = useState("");
  const router = useRouter();

  const onSubmit = async (data: LoginFormInputs) => {
    setServerError("");

    try {
      //? Call login API
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || "Login failed");
      }

      // setTimeout(()=>{

      // console.log(JSON.stringify(data))

      //   router.push('/dashboard'); //* Redirect after login
      // },1000)

      //? replace() prevents the login page from remaining in browser history, and refresh() requests updated server-rendered content.
      router.replace("/dashboard");
      router.refresh();
    } catch (error: any) {
      setServerError(error.message);
    }
  };

  const goHome = () => {
    router.push("/");
  };

  return (
    <div className="h-full flex items-center justify-center bg-transparent text-white">
      <div className="w-screen max-w-md bg-gradient-to-t from-zinc-50/5 via-zinc-50/5 to-zinc-50/5 p-8 rounded shadow">
        <h2 className="text-2xl font-semibold text-center mb-6">Admin Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-500 mt-1">
              {errors.email ? (
                <p className="text-sm text-red-500 mt-1">
                  {errors.email.message || "Invalid user or password"}
                </p>
              ) : (
                "Use your admin email"
              )}
            </span>
          </div>

          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-500 mt-1">
              {errors.password ? (
                <p className="text-sm text-red-500 mt-1">
                  {errors.password.message || "Invalid user or password"}
                </p>
              ) : (
                "Use your admin password"
              )}
            </span>
          </div>

          {serverError && (
            <p className="text-sm text-red-600 mb-4">{serverError}</p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition disabled:opacity-50"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </form>

        <Button
          className="mt-4 text-center bg-emerald-700 w-full transition hover:bg-emerald-800 text-white py-2 rounded"
          onClick={goHome}
        >
          Go Home
        </Button>
      </div>
    </div>
  );
};

export default Login;
