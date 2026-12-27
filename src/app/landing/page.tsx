"use client";

const steps = ["할 일 적기", "나눠 맡기", "끝내기", "돌아보기"];

export default function LandingPage() {
  return (
    <main>
      <section className="flex h-dvh items-center justify-center">
        <h1 className="text-4xl font-bold">아래로 내려 보세요</h1>
      </section>
      <section className="flex items-start gap-10 px-10 py-40">
        <h2 className="w-1/3 text-3xl font-bold">Flow로 일하는 네 단계</h2>
        <div className="grow space-y-60">
          {steps.map((step) => (
            <StepCard key={step}>{step}</StepCard>
          ))}
        </div>
      </section>
      <section className="flex h-dvh items-center justify-center">
        <p className="text-2xl">지금 시작해 보세요</p>
      </section>
    </main>
  );
}

function StepCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-64 items-center justify-center rounded-xl bg-brand text-2xl text-white">
      {children}
    </div>
  );
}
