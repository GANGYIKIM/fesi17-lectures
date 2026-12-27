"use client";

const paragraphs = [
  "움직임은 눈길을 끕니다. 그래서 정말 봐야 할 것이 움직여야 합니다. 모든 것이 움직이면 어디를 봐야 할지 알 수 없습니다.",
  "좋은 움직임은 어디에서 왔고 어디로 가는지 알려 줍니다. 메뉴가 버튼에서 내려오면, 다시 누르면 올라갈 것을 짐작할 수 있습니다.",
  "빠르기도 중요합니다. 자주 보는 움직임은 짧아야 합니다. 처음에는 멋져 보여도 하루에 백 번 보면 기다리는 시간이 됩니다.",
  "마지막으로, 움직이지 않아도 쓸 수 있어야 합니다. 움직임을 꺼 둔 사람에게도 같은 내용이 보여야 합니다.",
];

export default function ReadingMotionPage() {
  return (
    <main className="mx-auto w-full max-w-md p-10">
      <div className="fixed inset-x-0 top-0 h-2 origin-left bg-brand" />
      <h1 className="text-2xl font-bold">움직임을 넣기 전에</h1>
      {paragraphs.map((text) => (
        <p key={text} className="mt-32 text-2xl/relaxed">
          {text}
        </p>
      ))}
    </main>
  );
}
