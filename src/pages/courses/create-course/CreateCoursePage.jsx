import { useRef, useState } from "react";
import { Form, Formik } from "formik";
import Wizard from "@components/wizard";
import CourseInfoStep from "./step-one-course-info/CourseInfoStep";
import CourseDetailsStep from "./step-two-course-details/CourseDetailsStep";
import { validationSchema } from "./components/validationSchema";
import CourseSeoDetails from "./step-three-course-seo/CourseSeoDetails";
import CourseTechnologyStep from "./step-four-course-tech/CourseTechnologyStep";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import CourseReviewStep from "./step-five-course-review/CourseReviewStep";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addCourseTechnology,
  createCourse,
} from "../../../core/services/course/course.service";
import toast from "react-hot-toast";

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
    <>
      <BreadCrumbs
        title="ساخت دوره جدید"
        data={[{ title: "دوره ها" }, { title: "ساخت دوره جدید" }]}
      />
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleCreateCourse}
      >
        <Form>
          <div className="horizontal-wizard">
            <Wizard ref={ref} steps={steps} instance={setStepper} />
          </div>
        </Form>
      </Formik>
    </>
  );
};

export default CreateCoursePage;
