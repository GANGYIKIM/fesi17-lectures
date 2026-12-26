export default function FormPage() {
  return (
    <main className="">
      <form className="">
        <div className="">
          <label htmlFor="email" className="">
            이메일
          </label>
          <input
            type="email"
            id="email"
            placeholder="abc@example.com"
            required
            className=""
          />
        </div>
        <div className="">
          <label htmlFor="password" className="">
            비밀번호
          </label>
          <input type="password" id="password" required className="" />
        </div>
        <div className="">
          <input type="checkbox" id="remember" className="" />
          <label htmlFor="remember" className="">
            로그인 상태 유지
          </label>
        </div>
        <button type="submit" className="">
          로그인
        </button>
      </form>
    </main>
  );
}
