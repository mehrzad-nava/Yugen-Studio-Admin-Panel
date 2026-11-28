import { Button, Input, Label } from "reactstrap";
import { Plus } from "react-feather";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
import { selectThemeColors } from "@utils";

import { courseList } from "../../../core/services/course/course.service";
import { formFieldOptions } from "../../../utility/utils/selectOptions";

const ScheduleSidebar = ({
  onAddSchedule,
  courseId,
  setCourseId,
  isCoursesPending,
  courseOptions = [],
}) => {
  return (
    <div className="p-2">
      <Button color="primary" className="w-100 mb-2" onClick={onAddSchedule}>
        <Plus size={16} className="me-50" />
        افزودن زمان‌بندی
      </Button>
      <div className="mb-1">
        <Label className="form-label">انتخاب دوره</Label>
        <Select
          theme={selectThemeColors}
          className="react-select"
          classNamePrefix="select"
          options={courseOptions}
          isLoading={isCoursesPending}
          placeholder="دوره را انتخاب کنید"
          value={
            courseOptions.find((option) => option.value === courseId) ?? null
          }
          onChange={(option) => setCourseId(option?.value ?? "")}
        />
      </div>

      <div className="mb-1">
        <Label className="form-label">تاریخ شروع</Label>
        <Input placeholder="انتخاب تاریخ شروع" disabled />
      </div>
      <div className="mb-1">
        <Label className="form-label">تاریخ پایان</Label>
        <Input placeholder="انتخاب تاریخ پایان" disabled />
      </div>
    </div>
  );
};

export default ScheduleSidebar;
