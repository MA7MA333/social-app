import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import { Link } from "react-router-dom";
import { ImSpinner3 } from "react-icons/im";
import z from "zod";
import useRegister from "../../Hooks/useRegister";

const schema = z
  .object({
    name: z
      .string()
      .min(3, "minLength Must b 3 Character")
      .max(15, "maxLength Must Be Less Than 16 Character")
      .nonempty("Must Be Enter A Name"),
    username: z
      .string()
      .min(3, "minLength Must b 3 Character")
      .max(15, "maxLength Must Be Less Than 16 Character")
      .nonempty("Must Be Enter A userName"),
    email: z.email("Enter A Valid Email").nonempty("Must Be Enter Email"),
    dateOfBirth: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter A Valid Date")
      .refine((data) => {
        const userDate = new Date(data);
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        return userDate < currentDate;
      }, "Can't Enter Future Date"),
    gender: z.enum(["male", "female"], "Gender Must Be Male Or Female"),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])(?=\S{8,}$).*$/,
        "Enter A Strong Password",
      ),
    rePassword: z.string(),
  })
  .refine((obj) => obj.password === obj.rePassword, {
    path: ["rePassword"],
    error: "password And rePassword Must Be the Same",
  });

type RegisterValues = z.infer<typeof schema>;

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const mutation = useRegister();
  const form = useForm<RegisterValues>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: undefined,
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
    mode: "all",
  });

  const passwordValue = useWatch({
    control: form.control,
    name: "password",
  });

  const rePasswordValue = useWatch({
    control: form.control,
    name: "rePassword",
  });
  const handleRegister = (values: RegisterValues) => mutation.mutate(values);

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
                Get started
              </p>
              <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Fill in your details to create a new profile.
              </p>
            </div>

            <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-semibold text-slate-700">
                  <span>Full name</span>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Enter your name"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                  />
                  {formState.errors.name && (
                    <div role="alert" className="alert alert-error alert-soft">
                      <span>{formState.errors.name.message}</span>
                    </div>
                  )}
                </label>

                <label className="space-y-1.5 text-sm font-semibold text-slate-700">
                  <span>Username</span>
                  <input
                    {...register("username")}
                    type="text"
                    placeholder="Choose a username"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                  />
                  {formState.errors.username && (
                    <div role="alert" className="alert alert-error alert-soft">
                      <span>{formState.errors.username.message}</span>
                    </div>
                  )}
                </label>
              </div>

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

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-semibold text-slate-700">
                  <span>Date of birth</span>
                  <input
                    {...register("dateOfBirth")}
                    type="date"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                  />
                  {formState.errors.dateOfBirth && (
                    <div role="alert" className="alert alert-error alert-soft">
                      <span>{formState.errors.dateOfBirth.message}</span>
                    </div>
                  )}
                </label>

                <label className="space-y-1.5 text-sm font-semibold text-slate-700">
                  <span>Gender</span>
                  <select
                    {...register("gender")}
                    defaultValue=""
                    className="select select-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  {formState.errors.gender && (
                    <div role="alert" className="alert alert-error alert-soft">
                      <span>{formState.errors.gender.message}</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-semibold text-slate-700 relative">
                  <span>Password</span>
                  <input
                    {...register("password")}
                    type={showPassword ? "Text" : "password"}
                    placeholder="Create a password"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                  />
                  {passwordValue ? (
                    <span
                      className="absolute inset-e-2 top-8 cursor-pointer"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword === true ? (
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

                <label className="space-y-1.5 text-sm font-semibold text-slate-700 relative">
                  <span>Confirm password</span>
                  <input
                    {...register("rePassword")}
                    type={showRePassword ? "text" : "password"}
                    placeholder="Repeat password"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 focus:border-sky-500 focus:outline-none"
                  />
                  {rePasswordValue ? (
                    <span
                      onClick={() => setShowRePassword(!showRePassword)}
                      className="absolute inset-e-2 top-8 cursor-pointer"
                    >
                      {showRePassword === true ? (
                        <FaEye size={18} />
                      ) : (
                        <IoIosEyeOff size={18} />
                      )}
                    </span>
                  ) : null}
                  {formState.errors.rePassword && (
                    <div role="alert" className="alert alert-error alert-soft">
                      <span>{formState.errors.rePassword.message}</span>
                    </div>
                  )}
                </label>
              </div>

              <button
                disabled={mutation.isPending}
                type="submit"
                className="auth-submit mt-2 h-12 w-full cursor-pointer font-bold text-white disabled:cursor-not-allowed"
              >
                {mutation.isPending ? (
                  <ImSpinner3 className="animate-spin mx-auto" />
                ) : (
                  "Create account"
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-sky-600 hover:text-sky-700"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
