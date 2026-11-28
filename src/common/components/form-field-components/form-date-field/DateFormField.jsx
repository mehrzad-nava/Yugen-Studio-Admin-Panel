import { useEffect, useState } from "react";
import { useFormikContext } from "formik";
import { Popover, PopoverBody, Col, Label } from "reactstrap";
import { DayPicker as PersianDayPicker, faIR } from "@daypicker/persian";
import { DayPicker as EnglishDayPicker } from "@daypicker/react";
import { useTranslation } from "react-i18next";
import "@daypicker/react/style.css";
import "./DateFormField.scss";
import { dateConversion } from "../../../../utility/utils/dateConversion";

const DateFormField = ({ labelText, name, md = 6 }) => {
  const { i18n } = useTranslation("common");

  const isPersian = i18n.language === "fa";
  const lang = isPersian ? "fa-IR" : "en-US";

  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext();

  const fieldValue = values[name];

  const [date, setDate] = useState(
    fieldValue ? new Date(fieldValue) : undefined,
  );

  useEffect(() => {
    setDate(fieldValue ? new Date(fieldValue) : undefined);
  }, [fieldValue]);

  const selectedDate = fieldValue
    ? dateConversion(new Date(fieldValue), "numeric", lang)
    : "انتخاب تاریخ";

  const [isOpen, setIsOpen] = useState(false);

  const handleApply = async () => {
    if (!date) return;

    await setFieldValue(name, date.toISOString());
    setFieldTouched(name, true);
    setIsOpen(false);
  };

  const handleClear = () => {
    setDate(undefined);
    setFieldValue(name, "");
    setFieldTouched(name, true);
    setIsOpen(false);
  };

  return (
    <Col md={md} xs={12}>
      <Label className="form-label" for={name}>
        {labelText}
      </Label>

      <button
        type="button"
        id={name}
        className={`form-control text-start ${
          touched[name] && errors[name] ? "is-invalid" : ""
        }`}
      >
        {selectedDate}
      </button>

      <Popover
        target={name}
        isOpen={isOpen}
        toggle={() => setIsOpen((prev) => !prev)}
        trigger="legacy"
        placement="top"
        popperClassName="course-date-popover"
      >
        <PopoverBody className="p-1">
          {isPersian ? (
            <PersianDayPicker
              mode="single"
              locale={faIR}
              dir="rtl"
              selected={date}
              onSelect={setDate}
              defaultMonth={date}
              footer={date ? dateConversion(date) : "یک تاریخ انتخاب کنید"}
            />
          ) : (
            <EnglishDayPicker
              mode="single"
              dir="ltr"
              selected={date}
              onSelect={setDate}
              defaultMonth={date}
              footer={
                date ? dateConversion(date, "numeric", lang) : "Select a date"
              }
            />
          )}

          <div className="d-flex gap-1 mt-1">
            <button
              type="button"
              onClick={handleApply}
              disabled={!date}
              className="btn btn-primary flex-fill"
            >
              اعمال
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="btn btn-outline-secondary flex-fill"
            >
              پاک کردن
            </button>
          </div>
        </PopoverBody>
      </Popover>

      {touched[name] && errors[name] && (
        <div className="text-danger font-small-3 mt-25">{errors[name]}</div>
      )}
    </Col>
  );
};

export default DateFormField;
