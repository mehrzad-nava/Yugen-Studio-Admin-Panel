import * as Yup from "yup";

export const validationSchema = Yup.object({
  currentCurseId: Yup.string().required("انتخاب دوره الزامی است"),
  courseGroupId: Yup.string().required("انتخاب گروه الزامی است"),

  startDate: Yup.string().required("انتخاب تاریخ شروع الزامی است"),
  startTime: Yup.string().required("زمان شروع الزامی است"),
  endTime: Yup.string()
    .required("زمان پایان الزامی است")
    .test(
      "after-start-time",
      "زمان پایان باید بعد از زمان شروع باشد",
      function (value) {
        const { startTime } = this.parent;
        if (!value || !startTime) return true;
        return value > startTime;
      },
    ),
  weekNumber: Yup.number()
    .integer("تعداد هفته‌ها باید عدد صحیح باشد")
    .min(1, "حداقل یک هفته وارد کنید")
    .required("تعداد هفته‌ها الزامی است"),
  rowEffect: Yup.number()
    .integer("تعداد جلسات باید عدد صحیح باشد")
    .min(1, "حداقل یک جلسه وارد کنید")
    .required("تعداد جلسات الزامی است"),
});
