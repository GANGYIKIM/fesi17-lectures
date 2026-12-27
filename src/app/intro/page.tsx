import Link from "next/link";

export default function IntroPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">서비스 소개</h1>
      <p className="mt-2">할 일을 한눈에 볼 수 있습니다</p>
      <Link
        href="/intro/team"
        className="mt-6 inline-block text-brand underline"
      >
        만든 사람들
      </Link>
    </main>
  );
}
