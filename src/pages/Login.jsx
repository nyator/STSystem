import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { LuArrowRight, LuLockKeyhole, LuMail } from "react-icons/lu";
import toast from "react-hot-toast";
import { FormInput } from "../components/ui/Input";
import { useAuth } from "../Hooks/useAuth";
import logo from "../assets/logo.png";

// The real ticket workflow, in order. The login panel shows a ticket moving through it.
const LIFECYCLE = ["Open", "Assigned", "In progress", "Resolved", "Closed"];

// Demo accounts are only listed in development builds.
const DEMO_ACCOUNTS = import.meta.env.DEV
  ? [
      { role: "Admin", email: "admin@gmail.com", password: "admin123" },
      { role: "Client", email: "client@gmail.com", password: "client123" },
      { role: "Assignee", email: "assignee@gmail.com", password: "assignee123" },
    ]
  : [];

function Lifecycle() {
  return (
    <ol aria-label="Ticket workflow" className="lifecycle relative mt-10 grid grid-cols-5 gap-2">
      {LIFECYCLE.map((stage, index) => (
        <li key={stage} className="relative" style={{ "--i": index }}>
          <span className="lifecycle-bar block h-1 rounded-full bg-white/15" aria-hidden="true" />
          <span className="lifecycle-label mt-3 block text-[11px] font-medium text-white/60">
            {stage}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({ defaultValues: { email: "", password: "" } });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = (data) => {
    try {
      login(data.email, data.password);
      toast.success("Signed in");
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (error) {
      setError("password", { type: "manual", message: error.message });
    }
  };

  const fillDemo = (account) => {
    clearErrors();
    setValue("email", account.email);
    setValue("password", account.password);
  };

  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] dark:bg-[#0f141b]">
      {/* Brand panel */}
      <section
        aria-labelledby="brand-title"
        className="relative hidden overflow-hidden bg-[#0b1220] p-12 text-white lg:flex lg:flex-col lg:justify-between"
      >
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="" width="32" height="32" className="h-8 w-8" />
          <span className="text-[15px] font-semibold tracking-tight">STSystem</span>
        </div>

        <div className="max-w-lg">
          <h2 id="brand-title" className="text-[clamp(2rem,3.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Every request,
            <br />
            from open to closed.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70">
            Clients log issues. Admins route them to the right person. Assignees work them
            through to resolved, and every step lands on the ticket's timeline.
          </p>
          <Lifecycle />
        </div>

        <p className="text-xs text-white/50">Support ticket system</p>
      </section>

      {/* Sign-in form */}
      <section className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <img src={logo} alt="" width="32" height="32" className="h-8 w-8" />
            <span className="text-[15px] font-semibold tracking-tight text-gray-950 dark:text-white">STSystem</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-gray-950 dark:text-white">Sign in</h1>
          <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">
            Use the email and password for your account.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-gray-800 dark:text-gray-200">
                Email
              </label>
              <FormInput
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                placeholder="you@company.com"
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                icon={<LuMail aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" size={15} />}
                register={register}
                formfields={{ required: "Enter your email" }}
                error={errors.email}
              />
              {errors.email && (
                <p id="login-email-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-gray-800 dark:text-gray-200">
                Password
              </label>
              <FormInput
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Your password"
                aria-invalid={errors.password ? "true" : "false"}
                aria-describedby={errors.password ? "login-password-error" : undefined}
                icon={<LuLockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" size={15} />}
                register={register}
                formfields={{ required: "Enter your password" }}
                error={errors.password}
              />
              {errors.password && (
                <p id="login-password-error" role="alert" className="mt-1 text-xs text-red-700 dark:text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-lift group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gray-950 text-sm font-medium text-white hover:bg-blue-700 dark:bg-white dark:text-gray-950 dark:hover:bg-blue-200"
            >
              Sign in
              <LuArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </button>
          </form>

          {DEMO_ACCOUNTS.length > 0 && (
            <div className="mt-8 rounded-xl border border-dashed border-gray-300 p-4 dark:border-gray-700">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                Demo accounts <span className="font-normal text-gray-500">(development only)</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.email}
                    type="button"
                    onClick={() => fillDemo(account)}
                    className="btn-lift h-8 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-800 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    {account.role}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Login;
