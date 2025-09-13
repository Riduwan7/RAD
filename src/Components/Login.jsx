import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert("✅ Login Successful!");
      navigate("/");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-sky-50 via-rose-50 to-amber-50">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
        className="w-[22rem] sm:w-[26rem] rounded-2xl bg-white shadow-lg border border-slate-100"
      >
        <div className="p-7 pb-4 text-center">
          <h1 className="text-2xl font-semibold text-slate-800">Admin Login</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back</p>
        </div>

        <motion.form
          onSubmit={submit}
          className="px-7 pb-7 space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.1, duration: 0.4 } }}
        >
          <div className="space-y-1">
            <label className="text-sm text-slate-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-200"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-slate-600">Password</label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 pr-14 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-200"
                required
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded-md text-slate-600 hover:bg-slate-100"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-200" />
              Remember me
            </label>
            <button type="button" className="text-sky-700 hover:underline">Forgot?</button>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-xl bg-sky-600 text-white py-3 font-medium shadow-sm hover:bg-sky-700 disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </motion.button>

          <p className="text-xs text-slate-500 text-center">Demo: Any Email / Any Password</p>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default Login;
