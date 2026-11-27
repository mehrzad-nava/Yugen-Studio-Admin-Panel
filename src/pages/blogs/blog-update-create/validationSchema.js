import * as Yup from "yup";

export const validationSchema = Yup.object({
  title: Yup.string().trim().required("عنوان بلاگ الزامی است"),
  miniDescribe: Yup.string().trim().required("توضیحات کوتاه الزامی است"),
  newsCategoryId: Yup.string().required("انتخاب دسته‌بندی الزامی است"),
  isSlider: Yup.boolean(),

  describe: Yup.string().required("محتوای بلاگ الزامی است"),
  googleTitle: Yup.string().trim().required("عنوان گوگل الزامی است"),
  googleDescribe: Yup.string().trim().required("توضیحات گوگل الزامی است"),
  keyword: Yup.string()
    .trim()
    .required("وارد کردن حداقل یک کلمه کلیدی الزامی است"),

  image: Yup.mixed().nullable(),
});

export const editValidationSchema = validationSchema.shape({
  slideNumber: Yup.number()
    .integer("شماره اسلاید باید عدد صحیح باشد")
    .min(1, "شماره اسلاید باید حداقل ۱ باشد")
    .notRequired(),
});
