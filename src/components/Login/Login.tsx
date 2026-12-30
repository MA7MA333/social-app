import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import { Link } from "react-router-dom";
import { ImSpinner3 } from "react-icons/im";
import z from "zod";
import useLogin from "../../Hooks/useLogin";

const schema = z.object({
  email: z.email("Enter A Valid Email").nonempty("Must Be Enter Email"),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])(?=\S{8,}$).*$/,
      "Enter A Strong Password",
    ),
});

type LoginValues = z.infer<typeof schema>;

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const mutation = useLogin();

  const form = useForm<LoginValues>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(schema),
    mode: "all",
  });

  const passwordValue = useWatch({
    control: form.control,
    name: "password",
  });
  const handleLogin = (values: LoginValues) => mutation.mutate(values);

  const { register, handleSubmit, formState } = form;

  return (
    <section className="auth-page px-4">
      <div className="auth-card mx-auto">
        <aside className="auth-brand" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}route-logo.png`} alt="" />
        </aside>
        <div className="auth-content">
          <div className="mx-auto max-w-xl">
            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-sky-600">
                Welcome back
              </p>
              <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Sign in to your account
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Enter your details to continue your social journey.
              </p>
            </div>

            <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                <span>Email address</span>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="name@example.com"
                  className="input input-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                />
                {formState.errors.email && (
                  <div role="alert" className="alert alert-error alert-soft">
                    <span>{formState.errors.email.message}</span>
                  </div>
                )}
              </label>

              <label className="block space-y-1.5 text-sm font-semibold text-slate-700 relative">
                <span>Password</span>
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input input-bordered h-12 w-full rounded-xl bg-slate-50 pr-12 focus:border-sky-500 focus:outline-none"
                />
                {passwordValue ? (
                  <span
                    className="absolute inset-e-3 top-9 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FaEye size={18} />
                    ) : (
                      <IoIosEyeOff size={18} />
                    )}
                  </span>
                ) : null}

                {formState.errors.password && (
                  <div role="alert" className="alert alert-error alert-soft">
                    <span>{formState.errors.password.message}</span>
                  </div>
                )}
              </label>

              <button
                disabled={mutation.isPending}
                type="submit"
                className="auth-submit mt-2 h-12 w-full cursor-pointer font-bold text-white disabled:cursor-not-allowed"
              >
                {mutation.isPending ? (
                  <ImSpinner3 className="animate-spin mx-auto" />
                ) : (
                  "Sign in"
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-sky-600 hover:text-sky-700"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
