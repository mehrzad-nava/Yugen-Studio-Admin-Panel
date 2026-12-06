import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCourseDetails } from "../../../../core/services/course/course.service";
import toast from "react-hot-toast";
import { useCourseDetails } from "../../../../hooks/course-hooks/useCourseDetails";
import BuildForm from "../../../create/BuildForm";
import CourseInfoStep from "../steps/step-one-course-info/CourseInfoStep";
import CourseDetailsStep from "../steps/step-two-course-details/CourseDetailsStep";
import CourseSeoDetails from "../steps/step-three-course-seo/CourseSeoDetails";
import CourseReviewStep from "../steps/step-five-course-review/CourseReviewStep";
import { editValidationSchema } from "../validationSchema";
import { useState } from "react";

const EditCoursePage = () => {
  const { id } = useParams();
  const { data: courseDetails, isPending, isError } = useCourseDetails(id);
  const [stepper, setStepper] = useState(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutateAsync: editCourse } = useMutation({
    mutationFn: updateCourseDetails,
  });

  console.log(courseDetails);

  const handleEditCourse = async (values) => {
    try {
      const courseData = { ...values, id };
      const response = await editCourse(courseData);
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: ["course", "details", id],
      });

      navigate("/courses/list");
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  const steps = [
    {
      id: "course-info",
      title: "اضافه کردن اطلاعات دوره",
      subtitle: "اطلاعات پایه دوره را وارد کنید",
      content: <CourseInfoStep onNext={() => stepper?.next()} isEdit={true} />,
    },
    {
      id: "course-details",
      title: "اضافه کردن جزئیات دوره",
      subtitle: "جزئیات و تنظیمات دوره را وارد کنید",
      content: (
        <CourseDetailsStep
          onNext={() => stepper?.next()}
          onPrevious={() => stepper?.previous()}
          isEdit={true}
        />
      ),
    },
    {
      id: "course-seo",
      title: "اطلاعات سئو دوره",
      subtitle: "اطلاعات سئو و تصاویر دوره را وارد کنید",
      content: (
        <CourseSeoDetails
          onNext={() => stepper?.next()}
          onPrevious={() => stepper?.previous()}
          isEdit={true}
          imageUrl={courseDetails?.image}
        />
      ),
    },
    {
      id: "course-review",
      title: "بررسی و ثبت دوره",
      subtitle: "اطلاعات واردشده را بررسی کنید",
      content: (
        <CourseReviewStep
          onPrevious={() => stepper?.previous()}
          isEdit={true}
        />
      ),
    },
  ];

  const initialValues = {
    title: courseDetails?.title ?? "",
    miniDescribe: courseDetails?.miniDescribe ?? "",
    cost: courseDetails?.cost ?? "",
    currentCoursePaymentNumber: courseDetails?.payments?.length ?? 0,
    capacity: courseDetails?.capacity ?? "",
    sessionNumber: courseDetails?.sessionNumber ?? "",
    describe: courseDetails?.describe ?? "",
    startTime: courseDetails?.startTime ?? "",
    endTime: courseDetails?.endTime ?? "",

    courseTypeId: courseDetails?.courseTypeId ?? "",
    courseStatusId: courseDetails?.statusId ?? "",
    courseLvlId: courseDetails?.courseLvlId ?? "",
    classId: courseDetails?.classId ?? "",
    teacherId: courseDetails?.teacherId ?? "",
    tremId: courseDetails?.tremId ?? "",
    shortLink: courseDetails?.shortLink ?? "",
    uniqeUrlString: courseDetails?.uniqeUrlString ?? "",

    googleTitle: courseDetails?.googleTitle ?? "",
    googleSchema: courseDetails?.googleSchema ?? "",
    coursePrerequisiteId: courseDetails?.coursePrerequisiteId ?? "",
    image: courseDetails?.image ?? null,
  };

  return (
    <BuildForm
      cancelPath="/courses/list"
      steps={steps}
      breadCrumbsTitle="ویرایش دوره"
      breadCrumbsOrigin="دوره ها"
      isEdit={true}
      setStepper={setStepper}
      courseDetails={courseDetails}
      handleSubmit={handleEditCourse}
      initialValues={initialValues}
      validationSchema={editValidationSchema}
      isPending={isPending}
      isError={isError}
    />
  );
};

export default EditCoursePage;
