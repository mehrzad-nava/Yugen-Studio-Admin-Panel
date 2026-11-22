import { useEffect } from "react";
import {
  Row,
  Col,
  Form,
  Button,
  Modal,
  Input,
  Label,
  ModalBody,
  ModalHeader,
} from "reactstrap";
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { selectThemeColors } from "@utils";
import "@styles/react/libs/react-select/_react-select.scss";

const statusOptions = [
  { value: true, label: "فعال" },
  { value: false, label: "غیرفعال" },
];

const CourseEditModal = ({ initialDetails, isOpen, toggle }) => {
  const {
    reset,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      miniDescribe: "",
      describe: "",
      capacity: 0,
      cost: 0,
      active: true,
      startTime: "",
      endTime: "",
      googleTitle: "",
      imageAddress: "",
      tumbImageAddress: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    reset({
      title: initialDetails?.title ?? "",
      miniDescribe: initialDetails?.miniDescribe ?? "",
      describe: initialDetails?.describe ?? "",
      capacity: initialDetails?.capacity ?? 0,
      cost: initialDetails?.cost ?? 0,
      active: initialDetails?.active ?? initialDetails?.isActive ?? true,
      startTime: initialDetails?.startTime?.split("T")[0] ?? "",
      endTime: initialDetails?.endTime?.split("T")[0] ?? "",
      googleTitle: initialDetails?.googleTitle ?? "",
      imageAddress: initialDetails?.imageAddress ?? "",
      tumbImageAddress: initialDetails?.tumbImageAddress ?? "",
    });
  }, [initialDetails, isOpen, reset]);

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      className="modal-dialog-centered modal-lg"
    >
      <ModalHeader className="bg-transparent" toggle={toggle} />
      <ModalBody className="px-sm-5 pt-50 pb-5">
        <div className="text-center mb-2">
          <h1 className="mb-1 font-bold">ویرایش اطلاعات دوره</h1>
        </div>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row className="gy-1 pt-75">
            <Col md={8} xs={12}>
              <Label className="form-label" for="title">
                عنوان دوره
              </Label>
              <Controller
                name="title"
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="title"
                    placeholder="عنوان دوره"
                    invalid={!!errors.title}
                  />
                )}
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="active">
                وضعیت فعالیت
              </Label>
              <Controller
                name="active"
                control={control}
                render={({ field }) => (
                  <Select
                    inputId="active"
                    isClearable={false}
                    className="react-select"
                    classNamePrefix="select"
                    options={statusOptions}
                    theme={selectThemeColors}
                    value={statusOptions.find(
                      (option) => option.value === field.value,
                    )}
                    onChange={(option) => field.onChange(option.value)}
                  />
                )}
              />
            </Col>

            <Col xs={12}>
              <Label className="form-label" for="miniDescribe">
                توضیحات کوتاه
              </Label>
              <Controller
                name="miniDescribe"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="miniDescribe"
                    type="textarea"
                    rows={2}
                    placeholder="توضیحات کوتاه دوره"
                  />
                )}
              />
            </Col>

            <Col xs={12}>
              <Label className="form-label" for="describe">
                توضیحات کامل
              </Label>
              <Controller
                name="describe"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="describe"
                    type="textarea"
                    rows={3}
                    placeholder="توضیحات دوره"
                  />
                )}
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="capacity">
                ظرفیت دوره
              </Label>
              <Controller
                name="capacity"
                control={control}
                rules={{ min: 0 }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="capacity"
                    type="number"
                    min={0}
                    invalid={!!errors.capacity}
                  />
                )}
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="cost">
                هزینه دوره
              </Label>
              <Controller
                name="cost"
                control={control}
                rules={{ min: 0 }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="cost"
                    type="number"
                    min={0}
                    invalid={!!errors.cost}
                  />
                )}
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="teacherName">
                استاد دوره
              </Label>
              <Input
                id="teacherName"
                value={initialDetails?.teacherName ?? ""}
                readOnly
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="startTime">
                تاریخ شروع
              </Label>
              <Controller
                name="startTime"
                control={control}
                render={({ field }) => (
                  <Input {...field} id="startTime" type="date" />
                )}
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="endTime">
                تاریخ پایان
              </Label>
              <Controller
                name="endTime"
                control={control}
                render={({ field }) => (
                  <Input {...field} id="endTime" type="date" />
                )}
              />
            </Col>

            <Col md={4} xs={12}>
              <Label className="form-label" for="courseStatusName">
                وضعیت دوره
              </Label>
              <Input
                id="courseStatusName"
                value={initialDetails?.courseStatusName ?? ""}
                readOnly
              />
            </Col>

            <Col xs={12}>
              <Label className="form-label" for="googleTitle">
                عنوان گوگل
              </Label>
              <Controller
                name="googleTitle"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="googleTitle"
                    placeholder="عنوان دوره در گوگل"
                  />
                )}
              />
            </Col>

            <Col md={6} xs={12}>
              <Label className="form-label" for="imageAddress">
                آدرس تصویر اصلی
              </Label>
              <Controller
                name="imageAddress"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="imageAddress"
                    placeholder="آدرس تصویر اصلی"
                  />
                )}
              />
            </Col>

            <Col md={6} xs={12}>
              <Label className="form-label" for="tumbImageAddress">
                آدرس تصویر بندانگشتی
              </Label>
              <Controller
                name="tumbImageAddress"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="tumbImageAddress"
                    placeholder="آدرس تصویر بندانگشتی"
                  />
                )}
              />
            </Col>

            <Col xs={12} className="text-center mt-2 pt-50">
              <Button type="submit" className="me-1" color="primary">
                ثبت تغییرات
              </Button>
              <Button type="button" color="secondary" outline onClick={toggle}>
                انصراف
              </Button>
            </Col>
          </Row>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default CourseEditModal;
