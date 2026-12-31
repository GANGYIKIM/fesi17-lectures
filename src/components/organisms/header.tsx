import Button from "../atoms/button";
import SearchForm from "../molecules/search-form";

const Header = () => {
  return (
    <header className="flex items-center justify-between border-b border-border p-4">
      <SearchForm />
      <div className="flex gap-2">
        <Button type="button" className="border border-border hover:bg-muted">
          로그인
        </Button>
        <Button type="button" className="bg-primary text-white">
          회원가입
        </Button>
      </div>
    </header>
  );
};

export default Header;
