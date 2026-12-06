
import { useEffect, useState } from "react";
import { useFormikContext } from "formik";
import { Row, Col, Button, Badge, Spinner } from "reactstrap";
import {
  ChevronRight,
  Check,
  Globe,
  FileText,
  Image,
} from "react-feather";

import ReviewField from "../../../../create/review/ReviewField";
import ReviewSection from "../../../../create/review/ReviewSection";

import {
  formFieldOptions,
  getOptionLabel,
} from "../../../../../utility/utils/selectOptions";
import EditorRenderer from "../../../../../common/components/editor-renderer/ٍEditorRenderer";
import { useBlogCategories } from "../../../../../hooks/blog-books/useBlogCategories";

const BlogReviewStep = ({
  onPrevious,
  isEdit = false,
  imageUrl = "",
}) => {
  const { values, isSubmitting } = useFormikContext();
  const [preview, setPreview] = useState("");

  const { data: categories } = useBlogCategories();

  const categoryOptions = formFieldOptions(
    categories,
    "categoryName",
  );

  const file = values.image;

  useEffect(() => {
    if (!file) {
      setPreview(imageUrl || "");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file, imageUrl]);

  const keywords = values.keyword
    ?.split(/[,،]/)
    .map((keyword) => keyword.trim())
    .filter(Boolean) ?? [];

  return (
    <>
      <h5 className="mb-25">بررسی و ثبت بلاگ</h5>

      <p className="text-muted mb-2">
        اطلاعات بلاگ را قبل از ثبت نهایی بررسی کنید
      </p>

      <Row className="gy-2">
        <Col xs={12}>
          <div className="border rounded p-2">
            <Row className="align-items-center gy-2">
              <Col md={3} xs={12}>
                {preview ? (
                  <img
                    src={preview}
                    alt={values.title}
                    className="w-100 rounded object-fit-cover"
                    style={{ height: "180px" }}
                  />
                ) : (
                  <div
                    className="border rounded d-flex align-items-center justify-content-center text-muted"
                    style={{ height: "180px" }}
                  >
                    <Image size={40} />
                  </div>
                )}
              </Col>

              <Col md={9} xs={12}>
                <div className="d-flex flex-wrap gap-50 mb-1">
                  <Badge color="light-primary">
                    {getOptionLabel(
                      categoryOptions,
                      values.newsCategoryId,
                    )}
                  </Badge>

                  <Badge
                    color={
                      values.isSlider
                        ? "light-success"
                        : "light-secondary"
                    }
                  >
                    {values.isSlider
                      ? "نمایش در اسلایدر"
                      : "عدم نمایش در اسلایدر"}
                  </Badge>
                </div>

                <h3 className="fw-bolder text-break">
                  {values.title}
                </h3>

                <p className="text-muted text-break mb-0">
                  {values.miniDescribe}
                </p>
              </Col>
            </Row>
          </div>
        </Col>

        <Col xs={12}>
          <ReviewSection title="اطلاعات سئو" icon={Globe}>
            <ReviewField
              labelText="عنوان گوگل"
              value={values.googleTitle}
            />

            <ReviewField
              labelText="توضیحات گوگل"
              value={values.googleDescribe}
            />

            <ReviewField
              labelText="کلمات کلیدی"
              value={
                <div className="d-flex flex-wrap gap-50">
                  {keywords.length ? (
                    keywords.map((keyword, index) => (
                      <Badge
                        key={`${keyword}-${index}`}
                        color="light-primary"
                        pill
                      >
                        {keyword}
                      </Badge>
                    ))
                  ) : (
                    <span>—</span>
                  )}
                </div>
              }
            />
          </ReviewSection>
        </Col>

        <Col xs={12}>
          <ReviewSection
            title="محتوای بلاگ"
            icon={FileText}
          >
            <EditorRenderer data={values.describe} />
          </ReviewSection>
        </Col>
      </Row>

      <div className="d-flex justify-content-between mt-2">
        <Button
          type="button"
          color="primary"
          onClick={onPrevious}
          disabled={isSubmitting}
        >
          <ChevronRight size={14} className="me-50" />
          قبلی
        </Button>

        <Button
          type="submit"
          color="success"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Spinner size="sm" className="me-50" />
          ) : (
            <Check size={16} className="me-50" />
          )}

          {isEdit ? "ذخیره تغییرات" : "ایجاد بلاگ"}
        </Button>
      </div>
    </>
  );
};

export default BlogReviewStep;
