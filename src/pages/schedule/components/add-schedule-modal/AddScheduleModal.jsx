import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Row,
  Spinner,
} from "reactstrap";
import { Formik, Form } from "formik";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  courseList,
  courseGroup,
} from "../../../../core/services/course/course.service";
import { addSchedule } from "../../../../core/services/schedule/schedule.service";
import DateFormField from "../../../../common/components/form-field-components/form-date-field/DateFormField";
import FormSelectField from "../../../../common/components/form-field-components/form-select-field/FormSelectField";
import FormField from "../../../../common/components/form-field-components/form-field/FormField";
import { formFieldOptions } from "../../../../utility/utils/selectOptions";
import { validationSchema } from "./validationSchema";

const initialValues = {
  currentCurseId: "",
  courseGroupId: "",
  startDate: "",
  startTime: "",
  endTime: "",
  weekNumber: "",
  rowEffect: "",
};

const AddScheduleModal = ({
  open,
  toggle,
  defaultCourseId,
  isCoursesPending,
  isCoursesError,
  courseOptions = [],
}) => {
  const queryClient = useQueryClient();

  const {
    data: courseGroups,
    isPending: isGroupsPending,
    isError: isGroupsError,
  } = useQuery({
    queryKey: ["course", "group", "reserve"],
    queryFn: courseGroup,
    select: (response) => response.data.courseGroupDtos,
    staleTime: 1000 * 60 * 10,
  });

  const { mutateAsync: createSchedule, isPending: isSaving } = useMutation({
    mutationFn: addSchedule,
  });

  const handleAddSchedule = async (values) => {
    try {
      const response = await createSchedule({
        ...values,
        courseGroupId: values.courseGroupId,
        weekNumber: values.weekNumber,
        rowEffect: values.rowEffect,
      });
      toast.success(response?.data?.message);
      await queryClient.invalidateQueries({
        queryKey: ["schedules", "admin"],
      });
      toggle();
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <Modal
      isOpen={open}
      toggle={!isSaving && toggle}
      backdrop={isSaving ? "static" : true}
      keyboard={!isSaving}
      centered
    >
      <ModalHeader toggle={!isSaving && toggle}>افزودن زمان‌بندی</ModalHeader>
      <Formik
        initialValues={{
          ...initialValues,
          currentCurseId: defaultCourseId,
        }}
        validationSchema={validationSchema}
        onSubmit={handleAddSchedule}
      >
        {({ values, setValues, isSubmitting }) => {
          const filteredGroups =
            courseGroups?.filter(
              (group) => group.CourseId === values.currentCurseId,
            ) ?? [];
          const groupOptions = formFieldOptions(
            filteredGroups,
            "groupName",
            "groupId",
          );

          return (
            <Form>
              <ModalBody>
                <Row className="gy-1">
                  <FormSelectField
                    md={12}
                    labelText="انتخاب دوره"
                    name="currentCurseId"
                    options={courseOptions}
                    placeholder="دوره را انتخاب کنید"
                    disabled={isCoursesPending || isSubmitting}
                    onValueChange={(value) =>
                      setValues((prev) => ({
                        ...prev,
                        currentCurseId: value,
                        courseGroupId: "",
                      }))
                    }
                  />
                  <FormSelectField
                    md={12}
                    labelText="انتخاب گروه"
                    name="courseGroupId"
                    options={groupOptions}
                    placeholder={
                      values.currentCurseId
                        ? "گروه را انتخاب کنید"
                        : "ابتدا دوره را انتخاب کنید"
                    }
                    disabled={
                      !values.currentCurseId || isGroupsPending || isSubmitting
                    }
                  />
                  {(isCoursesError || isGroupsError) && (
                    <small className="text-danger"> 
                      خطا در دریافت اطلاعات دوره‌ها یا گروه‌ها
                    </small>
                  )}
                  <DateFormField
                    md={12}
                    labelText="تاریخ شروع"
                    name="startDate"
                  />
                  <FormField
                    labelText="زمان شروع"
                    name="startTime"
                    type="time"
                  />
                  <FormField
                    labelText="زمان پایان"
                    name="endTime"
                    type="time"
                  />
                  <FormField
                    labelText="تعداد هفته‌ها"
                    name="weekNumber"
                    type="number"
                    min={1}
                    placeholder="تعداد هفته‌ها"
                  />
                  <FormField
                    labelText="تعداد جلسات در هفته"
                    name="rowEffect"
                    type="number"
                    min={1}
                    placeholder="تعداد جلسات"
                  />
                </Row>
              </ModalBody>
              <ModalFooter className="justify-content-between">
                <Button color="primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Spinner size="sm" className="me-50" />}
                  افزودن زمان‌بندی
                </Button>
                <Button
                  color="secondary"
                  outline
                  type="button"
                  onClick={toggle}
                  disabled={isSubmitting}
                >
                  انصراف
                </Button>
              </ModalFooter>
            </Form>
          );
        }}
      </Formik>
    </Modal>
  );
};

export default AddScheduleModal;
