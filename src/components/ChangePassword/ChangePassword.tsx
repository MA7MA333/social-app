import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { FaEye } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import { ImSpinner3 } from "react-icons/im";
import z from "zod";
import useChangePassword from "../../Hooks/useChangePassword";

const schema = z.object({
  password: z.string(),
  newPassword: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])(?=\S{8,}$).*$/,
      "Enter A Strong Password",
    ),
});

type ChangePasswordValues = z.infer<typeof schema>;

export default function ChangePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const mutation = useChangePassword();

  const form = useForm<ChangePasswordValues>({
    defaultValues: { password: "", newPassword: "" },
    resolver: zodResolver(schema),
    mode: "all",
  });

  const passwordValue = useWatch({ control: form.control, name: "password" });

  const newPasswordValue = useWatch({
    control: form.control,
    name: "newPassword",
  });

  const handleChangePassword = (values: ChangePasswordValues) =>
    mutation.mutate(values, { onSuccess: () => form.reset() });
  const { register, handleSubmit, formState } = form;

  return (
    <section className="password-page px-4 pb-10 pt-12">
      <div className="password-card">
        <aside className="password-rail" aria-hidden="true">
          <span>
            <FaShieldAlt />
          </span>
        </aside>
        <div className="password-content">
          <div className="mx-auto max-w-xl">
            <div className="mb-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
                Account security
              </p>
              <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Change your password
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Choose a strong new password to keep your account secure.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(handleChangePassword)}
              className="space-y-4"
            >
              <label className="block space-y-2 text-sm font-semibold text-slate-700">
                <span>Password</span>
                <div className="relative">
                  <input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your current password"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 pr-12 focus:border-sky-500 focus:outline-none"
                  />
                  {passwordValue ? (
                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showPassword}
                      className="absolute inset-e-3 top-1/2 inline-flex -translate-y-1/2 cursor-pointer items-center justify-center text-slate-500 transition hover:text-sky-600"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FaEye size={18} />
                      ) : (
                        <IoIosEyeOff size={18} />
                      )}
                    </button>
                  ) : null}
                </div>

                {formState.errors.password && (
                  <div role="alert" className="alert alert-error alert-soft">
                    <span>{formState.errors.password.message}</span>
                  </div>
                )}
              </label>

              <label className="block space-y-2 text-sm font-semibold text-slate-700">
                <span>New Password</span>
                <div className="relative">
                  <input
                    {...register("newPassword")}
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter your new password"
                    className="input input-bordered h-12 w-full rounded-xl bg-slate-50 pr-12 focus:border-sky-500 focus:outline-none"
                  />
                  {newPasswordValue ? (
                    <button
                      type="button"
                      aria-label={
                        showNewPassword
                          ? "Hide new password"
                          : "Show new password"
                      }
                      aria-pressed={showNewPassword}
                      className="absolute inset-e-3 top-1/2 inline-flex -translate-y-1/2 cursor-pointer items-center justify-center text-slate-500 transition hover:text-sky-600"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? (
                        <FaEye size={18} />
                      ) : (
                        <IoIosEyeOff size={18} />
                      )}
                    </button>
                  ) : null}
                </div>

                {formState.errors.newPassword && (
                  <div role="alert" className="alert alert-error alert-soft">
                    <span>{formState.errors.newPassword.message}</span>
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
                  "Change Password"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
