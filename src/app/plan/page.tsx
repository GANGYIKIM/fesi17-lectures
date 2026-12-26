import { Button } from "@/components/button";

export default function PlanPage() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-6 bg-white">
      <article className="w-80 rounded-xl border border-gray-200 bg-white p-8">
        <h2 className="text-lg font-bold text-gray-900">프로 요금제</h2>
        <p className="mt-2 text-gray-500">프로젝트 무제한, 팀원 10명까지</p>
        <p className="mt-4 text-2xl font-bold text-gray-900">월 12,000원</p>
        <Button className="mt-6 w-full">시작하기</Button>
      </article>
    </main>
  );
}
