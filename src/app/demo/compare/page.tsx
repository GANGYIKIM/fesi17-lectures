"use client";

import { AnimatePresence, motion } from "motion/react";
import { startTransition, useState, ViewTransition } from "react";
import Button from "@/components/button";
import { cn } from "@/lib/cn";
import "./compare.css";

const toast = "w-40 rounded-xl bg-primary py-3 text-center text-white";

// 1. CSS: 요소를 남겨 두고 display: none으로 숨김
function CssToast({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      className={cn(
        toast,
        "transition transition-discrete duration-1500 ease-out starting:translate-x-40 starting:opacity-0",
        !isOpen && "hidden translate-x-40 opacity-0",
      )}
    >
      저장했습니다
    </div>
  );
}

// 2. React: 요소는 바로 없애고, 브라우저가 찍어 둔 이미지를 움직임
function ReactToast({ isOpen }: { isOpen: boolean }) {
  return (
    isOpen && (
      <ViewTransition enter="slide" exit="slide">
        <div className={toast}>저장했습니다</div>
      </ViewTransition>
    )
  );
}

// 3. Motion: 움직임이 끝날 때까지 요소를 남겨 둠
function MotionToast({ isOpen }: { isOpen: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 160 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 160 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={toast}
        >
          저장했습니다
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const rows = [
  {
    name: "CSS",
    code: "transition-discrete",
    Toast: CssToast,
    closed: "DOM에 남아 있음",
    reverse: "그 자리에서 되돌아감",
    fit: "늘 있는 메뉴",
  },
  {
    name: "React",
    code: "<ViewTransition>",
    Toast: ReactToast,
    closed: "바로 없어짐",
    reverse: "끝날 때까지 기다림",
    fit: "페이지나 큰 화면 전환",
  },
  {
    name: "Motion",
    code: "<AnimatePresence>",
    Toast: MotionToast,
    closed: "다 움직인 뒤 없어짐",
    reverse: "그 자리에서 되돌아감",
    fit: "알림, 목록",
  },
];

export default function ComparePage() {
  const [isOpen, setIsOpen] = useState(true);
  // ViewTransition은 startTransition으로 바꾼 상태에만 움직임
  const [isReactOpen, setIsReactOpen] = useState(true);

  function toggle() {
    setIsOpen(!isOpen);
    startTransition(() => setIsReactOpen(!isOpen));
  }

  return (
    <main className="mx-auto w-full max-w-6xl p-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">사라지는 방법 비교하기</h1>
        <Button size="lg" onClick={toggle}>
          {isOpen ? "닫기" : "열기"}
        </Button>
      </div>
      <table className="mt-8 w-full table-fixed text-left text-lg">
        <thead className="border-b-2 border-brand">
          <tr>
            <th className="w-56 py-3">방법</th>
            <th className="w-88">움직임</th>
            <th>닫힌 뒤 요소</th>
            <th>도중에 되돌리면</th>
            <th>알맞은 곳</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, code, Toast, closed, reverse, fit }) => (
            <tr key={name} className="h-28 border-b border-border">
              <td>
                <p className="text-xl font-bold">{name}</p>
                <code className="text-base text-brand">{code}</code>
              </td>
              <td>
                <Toast isOpen={name === "React" ? isReactOpen : isOpen} />
              </td>
              <td>{closed}</td>
              <td>{reverse}</td>
              <td>{fit}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-lg">
        모달과 메뉴는 이미 쓰는 UI 라이브러리(Radix UI, Base UI)가 있으면 그
        라이브러리에 맡깁니다.
      </p>
    </main>
  );
}
