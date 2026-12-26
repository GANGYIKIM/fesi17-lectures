export default function SignupPage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <form className="w-80 space-y-8">
        <div className="relative">
          <input
            type="email"
            id="email"
            placeholder=" "
            className="w-full border-b-2 border-border py-2 focus:border-brand focus:outline-hidden"
          />
          <label
            htmlFor="email"
            className="absolute top-2 left-0 origin-left -translate-y-6 scale-75 text-gray-500 transition"
          >
            이메일
          </label>
        </div>
        <div className="relative">
          <input
            type="password"
            id="password"
            placeholder=" "
            className="w-full border-b-2 border-border py-2 focus:border-brand focus:outline-hidden"
          />
          <label
            htmlFor="password"
            className="absolute top-2 left-0 origin-left -translate-y-6 scale-75 text-gray-500 transition"
          >
            비밀번호
          </label>
        </div>
      </form>
    </main>
  );
}
