import * as Yup from "yup";

export const validationSchema = Yup.object({
  startDate: Yup.date()
    .typeError("تاریخ شروع را انتخاب کنید")
    .required("تاریخ شروع الزامی است"),
  endDate: Yup.date()
    .typeError("تاریخ پایان را انتخاب کنید")
    .min(Yup.ref("startDate"), "تاریخ پایان نباید قبل از تاریخ شروع باشد")
    .required("تاریخ پایان الزامی است"),
});
