import { useEffect, useState } from "react";
import { Input } from "reactstrap";
import { useFilterParams } from "../../../hooks/useFilterParams";
import { useDebouncedCallback } from "use-debounce";

const SearchInput = ({ onSearch, placeholder = "جستجو...", delay = 700 }) => {
  const [inputValue, setInputValue] = useState("");

  // const debounced = useDebouncedCallback(onSearch, delay);

  useEffect(() => {
    return () => debounced.cancel();
  }, [debounced]);

  return (
    <div className="d-flex align-items-center gap-1 pb-2">
      <h4>جستجو :</h4>
      <Input
        type="text"
        placeholder={placeholder}
        className="w-auto"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          debounced(e.target.value);
        }}
      />
    </div>
  );
};
export default SearchInput;
