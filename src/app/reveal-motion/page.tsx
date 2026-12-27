const features = [
  {
    title: "할 일을 한눈에",
    text: "오늘 할 일과 이번 주 할 일을 나눠서 봅니다.",
  },
  { title: "함께 쓰기", text: "팀원을 초대하고 할 일을 나눠 맡습니다." },
  { title: "알림 받기", text: "마감이 가까워지면 미리 알려 줍니다." },
  { title: "기록 남기기", text: "끝낸 일을 달력에서 다시 찾아봅니다." },
];

export default function RevealMotionPage() {
  return (
    <main className="mx-auto w-full max-w-md p-10">
      <h1 className="text-2xl font-bold">아래로 내려 보세요</h1>
      <div className="mt-[80vh] space-y-60 pb-60">
        {features.map((feature) => (
          <section
            key={feature.title}
            className="rounded-xl border border-border p-8"
          >
            <h2 className="text-xl font-bold">{feature.title}</h2>
            <p className="mt-2">{feature.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
