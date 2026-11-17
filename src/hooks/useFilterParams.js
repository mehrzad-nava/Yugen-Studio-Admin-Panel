import { useSearchParams } from "react-router-dom";

export const useFilterParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter_keys = [
    "Query",
    "courseLevelId",
    "CostDown",
    "CostUp",
    "StartDate",
    "EndDate",
    "TeacherId",
    'NewsCategoryId',
    'ListTech',
    'CourseTypeId',
    'TechCount',
    
  ];

  const get = (key) => searchParams.get(key) ?? "";

  const set = ({ key, value }) => {
    setSearchParams(
      (prev) => {
        const urlFilter = new URLSearchParams(prev);
        if (value == "" || value == null || value == "all")
          urlFilter.delete(key);
        else urlFilter.set(key, value);

        urlFilter.delete("PageNumber");
        return urlFilter;
      },
      { replace: true }
    );
  };

  const setMany = (list) => {
    setSearchParams(
      (prev) => {
        const urlFilter = new URLSearchParams(prev);
        list.forEach(({ key, value }) => {
          if (value == "" || value == null || value == "all")
            urlFilter.delete(key);
          else urlFilter.set(key, value);
        });
        urlFilter.delete("PageNumber");
        return urlFilter;
      },
      { replace: true }
    );
  };

  const setPagination = ({ key, value }) => {
    setSearchParams((prev) => {
      const urlSearch = new URLSearchParams(prev);
      if (value == "" || value == null || value == "1") urlSearch.delete(key);
      else urlSearch.set(key, value);
      return urlSearch;
    });
  };

  const clearFilters = () => {
    setSearchParams(
      (prev) => {
        const urlFilter = new URLSearchParams(prev);
        filter_keys.forEach((key) => urlFilter.delete(key));
        urlFilter.delete("PageNumber");
        return urlFilter;
      },
      { replace: true }
    );
  };

  return { searchParams, set, get, setMany, setPagination, clearFilters };
};
