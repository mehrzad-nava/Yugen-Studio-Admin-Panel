import * as Yup from "yup";

export const validationSchema = Yup.object({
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
    .integer("ظر  فیت باید صحیح باشد")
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

  courseTypeId: Yup.string().required("نوع دوره الزامی است"),
  courseStatusId: Yup.string().required("وضعیت دوره الزامی است"),
  courseLvlId: Yup.string().required("سطح دوره الزامی است"),
  classId: Yup.string().required("انتخاب کلاس الزامی است"),
  teacherId: Yup.string().required("انتخاب استاد الزامی است"),
  tremId: Yup.string().required("انتخاب ترم الزامی است"),
  shortLink: Yup.string().trim(),
  uniqeUrlString: Yup.string().trim().required("آدرس یکتای دوره الزامی است"),

  googleTitle: Yup.string().trim(),
  googleSchema: Yup.string().trim(),
  coursePrerequisiteId: Yup.string().trim(),
  image: Yup.mixed().nullable(),
});

export const editValidationSchema = validationSchema.shape({
  sessionNumber: validationSchema.fields.sessionNumber.notRequired(),
  courseTypeId: validationSchema.fields.courseTypeId.notRequired(),
  classId: validationSchema.fields.classId.notRequired(),
  tremId: validationSchema.fields.tremId.notRequired(),
  uniqeUrlString: validationSchema.fields.uniqeUrlString.notRequired(),
});
