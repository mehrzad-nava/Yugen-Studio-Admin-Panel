import { Button, Input, Label } from "reactstrap";
import { Plus } from "react-feather";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import ScheduleDateFilter from "./session-details-modal/schedule-date-filter/ScheduleDateFilter";

const ScheduleSidebar = ({
  onAddSchedule,
  courseId,
  setCourseId,
  isCoursesPending,
  courseOptions = [],
  showCourseFilter = true,
  onApplyDateRange,
  onResetDateRange,
  showStudentFilter = false,
  studentOptions = [],
  isStudentsPending = false,
  studentId,
  setStudentId,
}) => {
  return (
    <div className="p-2">
      <Button color="primary" className="w-100 mb-2" onClick={onAddSchedule}>
        <Plus size={16} className="me-50" />
        افزودن زمان‌بندی
      </Button>
      {showCourseFilter && (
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
      )}
      {showStudentFilter && (
        <div className="mb-1">
          <Label className="form-label">انتخاب دانشجو</Label>
          <Select
            theme={selectThemeColors}
            className="react-select"
            classNamePrefix="select"
            options={studentOptions}
            isLoading={isStudentsPending}
            placeholder="دانشجو را انتخاب کنید"
            noOptionsMessage={() => "دانشجویی یافت نشد"}
            isClearable
            value={
              studentOptions.find((option) => option.value === studentId) ??
              null
            }
            onChange={(option) => setStudentId(option?.value ?? "")}
          />
        </div>
      )}
      <ScheduleDateFilter
        onApplyDateRange={onApplyDateRange}
        onResetDateRange={onResetDateRange}
        disabled={
          (showCourseFilter && !courseId) || (showStudentFilter && !studentId)
        }
        disabledMessage={
          showStudentFilter
            ? "ابتدا یک دانشجو انتخاب کنید"
            : "ابتدا یک دوره انتخاب کنید"
        }
      />
    </div>
  );
};

export default ScheduleSidebar;
