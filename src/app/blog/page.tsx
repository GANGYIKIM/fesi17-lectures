const posts = [
  {
    id: 1,
    title: "CSS는 왜 어려울까",
    date: "2026-12-01",
    image: "/products/lamp.svg",
  },
  {
    id: 2,
    title: "책상 위 작은 정원",
    date: "2026-12-08",
    image: "/products/plant.svg",
  },
  {
    id: 3,
    title: "아침 커피와 기록",
    date: "2026-12-15",
    image: "/products/mug.svg",
  },
];

/*
  어두울 때의 색
  - 화면 배경: gray-900
  - 카드 배경: gray-800
  - 제목: white
  - 설명: gray-300
  - 날짜: gray-400
  - 자세히 보기: blue-400, 마우스를 올리면 blue-300
  맨 위에는 코드 4에서 만든 ThemeToggle 넣기
*/
export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white p-8">
      <h1 className="text-center text-4xl font-bold text-gray-900">
        나의 블로그
      </h1>
      <ul className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <li
            key={post.id}
            className="overflow-hidden rounded-xl bg-white shadow-lg"
          >
            <img src={post.image} alt="" className="h-48 w-full object-cover" />
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900">{post.title}</h2>
              <p className="mt-2 text-gray-600">
                짧은 글과 그림으로 남긴 기록입니다.
              </p>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-gray-500">{post.date}</span>
                <a href="#post" className="text-blue-600 hover:text-blue-800">
                  자세히 보기
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
