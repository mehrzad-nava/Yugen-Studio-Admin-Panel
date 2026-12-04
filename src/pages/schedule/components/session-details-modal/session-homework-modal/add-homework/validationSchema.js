import * as Yup from "yup";

export const validationSchema = Yup.object({
  hwTitle: Yup.string().trim().required("عنوان تکلیف الزامی است"),
  hwDescribe: Yup.string().trim().required("توضیحات تکلیف الزامی است"),
});
