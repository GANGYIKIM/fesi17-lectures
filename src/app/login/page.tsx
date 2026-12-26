import { Button } from "@/components/button";
import { Input } from "@/components/input";

/*
  S07에서 만든 로그인 폼. 오류 문구만 뺐음
  붙일 상태 (입력창은 src/components/input.tsx에서)
  - 입력창에 마우스를 올리면: 테두리가 연한 파란색
  - 입력창을 누르면: 테두리가 진한 파란색이 되고, 둘레에 연한 파란 띠가 생김
  - 잘못 입력하고 나오면: 테두리가 빨간색
  - 체크박스에 체크하면: 파란색
*/
export default function LoginPage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <form className="w-full max-w-sm">
        <div className="mb-5">
          <label htmlFor="email" className="text-sm font-medium text-gray-900">
            이메일
          </label>
          <Input
            type="email"
            id="email"
            placeholder="abc@example.com"
            required
            className="mt-2"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="password"
            className="text-sm font-medium text-gray-900"
          >
            비밀번호
          </label>
          <Input type="password" id="password" required className="mt-2" />
        </div>
        <div className="mb-5 flex items-center gap-2">
          <input type="checkbox" id="remember" className="size-4" />
          <label
            htmlFor="remember"
            className="text-sm font-medium text-gray-900"
          >
            로그인 상태 유지
          </label>
        </div>
        <Button type="submit" className="w-full">
          로그인
        </Button>
      </form>
    </main>
  );
}
