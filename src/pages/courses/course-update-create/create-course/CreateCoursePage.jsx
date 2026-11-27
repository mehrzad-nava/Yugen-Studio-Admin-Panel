import { useRef, useState } from "react";
import CourseInfoStep from "../steps/step-one-course-info/CourseInfoStep";
import CourseDetailsStep from "../steps/step-two-course-details/CourseDetailsStep";
import CourseSeoDetails from "../steps/step-three-course-seo/CourseSeoDetails";
import CourseTechnologyStep from "../steps/step-four-course-tech/CourseTechnologyStep";
import CourseReviewStep from "../steps/step-five-course-review/CourseReviewStep";
import { validationSchema } from "../validationSchema";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addCourseTechnology,
  createCourse,
} from "../../../../core/services/course/course.service";
import toast from "react-hot-toast";
import BuildForm from "../../../create/BuildForm";

const initialValues = {
  title: "",
  miniDescribe: "",
  cost: "",
  currentCoursePaymentNumber: 0,
  capacity: "",
  sessionNumber: "",
  describe: "",
  startTime: "",
  endTime: "",

  courseTypeId: "",
  courseStatusId: "",
  courseLvlId: "",
  classId: "",
  teacherId: "",
  tremId: "",
  shortLink: "",
  uniqeUrlString: "",

  googleTitle: "",
  googleSchema: "",
  coursePrerequisiteId: "",
  image: null,

  technologyIds: [],
};

const CreateCoursePage = () => {
  const ref = useRef(null);
  const [stepper, setStepper] = useState(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutateAsync: createNewCourse } = useMutation({
    mutationFn: createCourse,
  });

  const { mutateAsync: addTechnologies } = useMutation({
    mutationFn: addCourseTechnology,
  });

  const handleCreateCourse = async (values) => {
    try {
      const { technologyIds, ...courseData } = values;
      const { data } = await createNewCourse(courseData);
      console.log(data);

      await addTechnologies({
        courseId: data.id,
        technologyIds,
      });

      toast.success("دوره با موفقیت ایجاد شد");

      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });

      navigate("/courses/list");
    } catch (error) {
      toast.error("خطا در فرایند ثبت دوره");
    }
  };

  const steps = [
    {
      id: "course-info",
      title: "اضافه کردن اطلاعات دوره",
      subtitle: "اطلاعات پایه دوره را وارد کنید",
      content: <CourseInfoStep onNext={() => stepper?.next()} />,
    },
    {
      id: "course-details",
      title: "اضافه کردن جزئیات دوره",
      subtitle: "جزئیات و تنظیمات دوره را وارد کنید",
      content: (
        <CourseDetailsStep
          onNext={() => stepper?.next()}
          onPrevious={() => stepper?.previous()}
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
        />
      ),
    },
    {
      id: "course-technologies",
      title: "تکنولوژی و دسته‌بندی",
      subtitle: "تکنولوژی‌های دوره را انتخاب کنید",
      content: (
        <CourseTechnologyStep
          onNext={() => stepper?.next()}
          onPrevious={() => stepper?.previous()}
        />
      ),
    },
    {
      id: "course-review",
      title: "بررسی و ثبت دوره",
      subtitle: "اطلاعات واردشده را بررسی کنید",
      content: <CourseReviewStep onPrevious={() => stepper?.previous()} />,
    },
  ];

  return (
    <BuildForm
      cancelPath="/courses/list"
      steps={steps}
      breadCrumbsTitle="ساخت دوره جدید"
      breadCrumbsOrigin="دوره ها"
      setStepper={setStepper}
      handleSubmit={handleCreateCourse}
      initialValues={initialValues}
      validationSchema={validationSchema}
    />
  );
};

export default CreateCoursePage;
