"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/button";
import "./busy.css";

function TimerBox() {
  const [x, setX] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setX((prev) => (prev + 4) % 400), 16);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="size-16 rounded-xl bg-red-400" style={{ marginLeft: x }} />
  );
}

// 브라우저가 화면을 새로 그리기 직전마다 move를 불러 상자를 옮김
function RafBox() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let id = requestAnimationFrame(move);

    // raf는 콜백에 인자로 timestamp를 넘김
    // 즉 now는 브라우저가 넘겨주는 페이지가 열린 뒤 흐른 시간(ms)
    // https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame#timestamp
    function move(now: number) {
      // 1ms에 0.25px씩 이동하고, 400px에 닿으면 0으로 돌아감 (나머지 연산 때문에)
      const x = (now * 0.25) % 400;
      if (ref.current) ref.current.style.transform = `translateX(${x}px)`;
      // 한 번 예약하면 한 번만 실행되므로, 다음 프레임을 다시 예약함
      id = requestAnimationFrame(move);
    }

    // unmount되면 예약해 둔 프레임을 취소함
    return () => cancelAnimationFrame(id);
  }, []);

  return <div ref={ref} className="size-16 rounded-xl bg-green-500" />;
}

// 3초 동안 다른 일을 못 하게 붙잡아 둠
function keepBusy() {
  const end = performance.now() + 3000;
  while (performance.now() < end);
}

export default function BusyPage() {
  return (
    <main className="space-y-8 p-10">
      <Button onClick={keepBusy}>3초 동안 바쁘게 하기</Button>
      <div>
        <p className="mb-2">1. 타이머</p>
        <TimerBox />
      </div>
      <div>
        <p className="mb-2">2. CSS로 left 바꾸기</p>
        <div className="by-left size-16 rounded-xl bg-amber-400" />
      </div>
      <div>
        <p className="mb-2">3. CSS로 transform 바꾸기</p>
        <div className="by-transform size-16 rounded-xl bg-brand" />
      </div>
      <div>
        <p className="mb-2">4. requestAnimationFrame으로 transform 바꾸기</p>
        <RafBox />
      </div>
    </main>
  );
}
