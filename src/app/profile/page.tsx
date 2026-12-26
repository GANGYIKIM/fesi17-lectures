/* eslint-disable better-tailwindcss/no-unknown-classes -- 비교하려고 일부러 직접 지은 이름을 씀 */
import "./card.css";

export default function CardPage() {
  return (
    <main className="p-8">
      <article className="profile-card">
        <div className="profile-body">
          <h2 className="profile-name">김코딩</h2>
          <p className="profile-job">프론트엔드 개발자</p>
          <button type="button" className="profile-button">
            프로필 보기
          </button>
        </div>
      </article>
    </main>
  );
}
