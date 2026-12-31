import Button from "../atoms/button";
import Input from "../atoms/input";

const SearchForm = () => {
  return (
    <form className="flex gap-2">
      <Input aria-label="검색어" placeholder="검색어를 입력하세요" />
      <Button type="submit" className="bg-primary text-white">
        검색
      </Button>
    </form>
  );
};

export default SearchForm;
