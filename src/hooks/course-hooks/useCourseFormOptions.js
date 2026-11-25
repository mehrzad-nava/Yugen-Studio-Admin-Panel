import { formFieldOptions } from "../../utility/utils/selectOptions";
import { useClassrooms } from "../useClassrooms";
import { useTeachers } from "../useTeachers";
import { useTechnologies } from "../useTechnologies";
import { useTerms } from "../useTerms";
import { useCourseLevels } from "./useCourseLevels";
import { useCourseStatus } from "./useCourseStatus";
import { useCourseTypes } from "./useCourseTypes";

export const useCourseFormOptions = () => {
  const { data: courseTypes } = useCourseTypes();
  const { data: courseStatuses } = useCourseStatus();
  const { data: courseLevels } = useCourseLevels();
  const { data: classrooms } = useClassrooms();
  const { data: teachers } = useTeachers();
  const { data: terms } = useTerms();
  const { data: technologies } = useTechnologies();

  return {
    courseTypeOptions: formFieldOptions(courseTypes, "typeName"),
    courseStatusOptions: formFieldOptions(courseStatuses, "statusName"),
    courseLevelOptions: formFieldOptions(courseLevels, "levelName"),
    classroomOptions: formFieldOptions(classrooms, "classRoomName"),
    teacherOptions: formFieldOptions(teachers, "fullName", "teacherId"),
    termOptions: formFieldOptions(terms, "termName"),
    technologyOptions: formFieldOptions(technologies, "techName"),
  };
};
