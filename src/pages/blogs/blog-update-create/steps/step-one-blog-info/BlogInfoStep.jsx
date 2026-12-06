import { useFormikContext } from "formik";
import { Row, Col, Button, Input, Label } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";

import FormField from "../../../../../common/components/form-field-components/form-field/FormField";
import FormSelectField from "../../../../../common/components/form-field-components/form-select-field/FormSelectField";

import { formFieldOptions } from "../../../../../utility/utils/selectOptions";
import { useBlogCategories } from "../../../../../hooks/blog-books/useBlogCategories";

const stepFields = [
  "title",
  "newsCategoryId",
  "googleTitle",
  "keyword",
  "miniDescribe",
  "googleDescribe",
  "isSlider",
];

const BlogInfoStep = ({ onNext, isEdit }) => {
  const { values, setFieldValue, validateForm, setFieldTouched } =
    useFormikContext();

  const { data: categories } = useBlogCategories();

  const categoryOptions = formFieldOptions(categories, "categoryName");

  const handleNext = async () => {
    const validationErrors = await validateForm();

    const stepErrors = stepFields.filter((name) => validationErrors[name]);

    if (stepErrors.length) {
      stepErrors.forEach((name) => {
        setFieldTouched(name, true, false);
      });
      return;
    }

    onNext();
  };

  return (
    <>
      <h5 className="mb-25">اطلاعات پایه و سئو</h5>

      <p className="text-muted mb-2">
        عنوان، دسته‌بندی و اطلاعات مربوط به موتورهای جستجو را وارد کنید
      </p>

      <Row className="gy-1">
        <FormField
          labelText="عنوان بلاگ"
          name="title"
          placeholder="برای مثال: معرفی ری‌اکت"
        />

        <FormSelectField
          labelText="دسته‌بندی"
          name="newsCategoryId"
          placeholder="دسته‌بندی را انتخاب کنید"
          options={categoryOptions}
        />

        <FormField
          labelText="عنوان گوگل (SEO)"
          name="googleTitle"
          placeholder="عنوانی که در نتایج گوگل نمایش داده می‌شود"
        />

        <FormField
          labelText="کلمات کلیدی"
          name="keyword"
          placeholder="با کاما جدا کنید (برای مثال: ری‌اکت، برنامه‌نویسی)"
        />

        <FormField
          labelText="توضیحات کوتاه"
          name="miniDescribe"
          type="textarea"
          rows={3}
          placeholder="یک توضیح کوتاه برای نمایش در کارت بلاگ..."
        />

        <FormField
          labelText="توضیحات گوگل (SEO)"
          name="googleDescribe"
          type="textarea"
          rows={3}
          placeholder="توضیحات متنی برای سئو و نمایش در گوگل..."
        />

        <Col xs={12}>
          <div className="form-switch d-flex align-items-center gap-50 py-1">
            <Input
              type="switch"
              id="isSlider"
              checked={values.isSlider}
              onChange={(e) => setFieldValue("isSlider", e.target.checked)}
            />

            <Label for="isSlider" className="form-label mb-0">
              نمایش در اسلایدر اصلی سایت
            </Label>
          </div>
        </Col>
        {isEdit && (
          <FormField
            labelText="ترتیب نمایش در اسلایدر"
            name="slideNumber"
            type="number"
            min={1}
            placeholder="شماره اسلاید را وارد کنید"
            disabled={!values.isSlider}
            isUnknown={true}
          />
        )}
      </Row>

      <div className="d-flex justify-content-between mt-2">
        <Button type="button" color="secondary" outline disabled>
          <ChevronRight size={14} className="me-50" />
          قبلی
        </Button>

        <Button type="button" color="primary" onClick={handleNext}>
          بعدی
          <ChevronLeft size={14} className="ms-50" />
        </Button>
      </div>
    </>
  );
};

export default BlogInfoStep;
