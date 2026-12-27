import Link from "next/link";

export default function TeamPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">만든 사람들</h1>
      <p className="mt-2">세 명이 함께 만들었습니다</p>
      <Link
        href="/intro"
        className="mt-6 inline-block text-brand underline"
      >
        서비스 소개로
      </Link>
    </main>
  );
}
