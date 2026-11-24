import { useRef, useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Form } from "reactstrap";
import Wizard from "@components/wizard";
import CourseInfoStep from "./course-info-step-one/CourseInfoStep";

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
};

const validationSchema = Yup.object({
  title: Yup.string().trim().required("عنوان دوره الزامی است"),
  miniDescribe: Yup.string().trim().required("توضیحات کوتاه الزامی است"),
  cost: Yup.number()
    .min(0, "هزینه نمی‌تواند منفی باشد")
    .required("هزینه الزامی است"),
  currentCoursePaymentNumber: Yup.number()
    .integer("شماره پرداخت باید صحیح باشد")
    .min(0, "مقدار نمی‌تواند منفی باشد")
    .required("شماره پرداخت الزامی است"),
  capacity: Yup.number()
    .integer("ظرفیت باید صحیح باشد")
    .min(1, "حداقل ظرفیت ۱ نفر است")
    .required("ظرفیت دوره الزامی است"),
  sessionNumber: Yup.number()
    .integer("تعداد جلسات باید صحیح باشد")
    .min(1, "حداقل یک جلسه لازم است")
    .required("تعداد جلسات الزامی است"),
  describe: Yup.string().required("توضیحات دوره الزامی است"),
  startTime: Yup.string().required("تاریخ شروع الزامی است"),
  endTime: Yup.string()
    .required("تاریخ پایان الزامی است")
    .test(
      "after-start",
      "تاریخ پایان نباید قبل از تاریخ شروع باشد",
      function (value) {
        return !this.parent.startTime || value >= this.parent.startTime;
      },
    ),
});

const CreateCoursePage = () => {
  const ref = useRef(null);
  const [stepper, setStepper] = useState(null);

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
      content: <div>مرحله دوم</div>,
    },
    {
      id: "course-seo",
      title: "اطلاعات سئو دوره",
      subtitle: "اطلاعات سئو و تصاویر دوره را وارد کنید",
      content: <div>مرحله سوم</div>,
    },
    {
      id: "course-technologies",
      title: "تکنولوژی و دسته‌بندی",
      subtitle: "تکنولوژی‌های دوره را انتخاب کنید",
      content: <div>مرحله چهارم</div>,
    },
    {
      id: "course-review",
      title: "بررسی و ثبت دوره",
      subtitle: "اطلاعات واردشده را بررسی کنید",
      content: <div>مرحله پنجم</div>,
    },
  ];

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => console.log(values)}
    >
      {({ handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <div className="horizontal-wizard">
            <Wizard ref={ref} steps={steps} instance={setStepper} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CreateCoursePage;
