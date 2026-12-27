"use client";

import { motion } from "motion/react";
import { useState } from "react";

const faqs = [
  {
    question: "배송은 얼마나 걸리나요?",
    answer: "주문한 다음 날부터 2~3일 걸립니다.",
  },
  {
    question: "교환할 수 있나요?",
    answer:
      "받은 날부터 7일 안에 신청하면 됩니다. 상품을 쓰지 않았고 상자가 그대로 있어야 합니다. 보내는 비용은 저희가 냅니다.",
  },
  {
    question: "선물 포장도 되나요?",
    answer: "주문할 때 선물 포장을 고르면 됩니다. 카드도 함께 넣어 드립니다.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="mx-auto w-full max-w-md p-10">
      <h1 className="text-2xl font-bold">자주 묻는 질문</h1>
      <ul className="mt-6">
        {faqs.map((faq, index) => {
          const isOpen = index === openIndex;

          return (
            <li key={faq.question} className="border-b border-border">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full py-4 text-left font-bold"
              >
                {faq.question}
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0 }}
                transition={{ duration: 0.3 }}
                inert={!isOpen}
                className="overflow-hidden"
              >
                <p className="pb-4">{faq.answer}</p>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
