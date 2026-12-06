import * as Yup from "yup";

export const validationSchema = Yup.object({
  mode: Yup.string().oneOf(["upload", "url"]).required(),

  files: Yup.array().when("mode", {
    is: "upload",
    then: (schema) =>
      schema
        .min(1, "حداقل یک فایل انتخاب کنید")
        .test(
          "file-size",
          "حجم هر فایل نباید بیشتر از ۱۰۰ مگابایت باشد",
          (files) =>
            files?.every((file) => file.size <= 100 * 1024 * 1024) ?? true,
        ),
  }),

  url: Yup.string()
    .trim()
    .when("mode", {
      is: "url",
      then: (schema) =>
        schema
          .required("وارد کردن آدرس فایل الزامی است")
          .url("آدرس فایل معتبر نیست")
          .matches(/^https?:\/\//i, "آدرس باید با http یا https شروع شود"),
    }),
});
