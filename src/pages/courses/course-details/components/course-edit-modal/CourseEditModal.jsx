// import { Formik, Field } from "formik";
// import * as Yup from "yup";
// import {
//   Row,
//   Col,
//   Form,
//   Button,
//   Modal,
//   Input,
//   Label,
//   ModalBody,
//   ModalHeader,
//   FormFeedback,
// } from "reactstrap";
// import Select from "react-select";
// import { selectThemeColors } from "@utils";
// import "@styles/react/libs/react-select/_react-select.scss";
// import { useEditCourse } from "../../../../../hooks/useEditCourse";

// const statusOptions = [
//   { value: true, label: "فعال" },
//   { value: false, label: "غیرفعال" },
// ];

// const validationSchema = Yup.object({
//   title: Yup.string().trim().required("عنوان دوره الزامی است"),
//   capacity: Yup.number()
//     .integer("ظرفیت باید عدد صحیح باشد")
//     .min(0, "ظرفیت نمی‌تواند منفی باشد")
//     .required("ظرفیت دوره الزامی است"),
//   cost: Yup.number()
//     .min(0, "هزینه نمی‌تواند منفی باشد")
//     .required("هزینه دوره الزامی است"),
//   active: Yup.boolean().required(),
//   endTime: Yup.string().test(
//     "end-after-start",
//     "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد",
//     function (value) {
//       return !value || !this.parent.startTime || value >= this.parent.startTime;
//     },
//   ),
//   teacherName: Yup.string().trim().required("نام استاد الزامی است"),
//   courseStatusName: Yup.string().trim().required("نام استاد الزامی است"),
// });

// const CourseEditModal = ({ initialDetails, isOpen, toggle }) => {
//   const { mutate: editCourse, isPending: isEditCoursePending } =
//     useEditCourse();

//   const initialValues = {
//     title: initialDetails?.title ?? "",
//     miniDescribe: initialDetails?.miniDescribe ?? "",
//     describe: initialDetails?.describe ?? "",
//     capacity: initialDetails?.capacity ?? 0,
//     cost: initialDetails?.cost ?? 0,
//     teacherName: initialDetails?.teacherName ?? "",
//     courseStatusName: initialDetails?.courseStatusName ?? "",
//     active: initialDetails?.active ?? initialDetails?.isActive ?? true,
//     startTime: initialDetails?.startTime?.split("T")[0] ?? "",
//     endTime: initialDetails?.endTime?.split("T")[0] ?? "",
//     googleTitle: initialDetails?.googleTitle ?? "",
//     imageAddress: initialDetails?.imageAddress ?? "",
//     tumbImageAddress: initialDetails?.tumbImageAddress ?? "",
//   };

//   return (
//     <Modal
//       isOpen={isOpen}
//       toggle={toggle}
//       className="modal-dialog-centered modal-lg"
//     >
//       <ModalHeader className="bg-transparent" toggle={toggle} />
//       <ModalBody className="px-sm-5 pt-50 pb-5">
//         <div className="text-center mb-2">
//           <h1 className="mb-1 font-bold">ویرایش اطلاعات دوره</h1>
//         </div>

//         <Formik
//           key={isOpen ? "opened" : "closed"}
//           initialValues={initialValues}
//           enableReinitialize
//           validationSchema={validationSchema}
//           onSubmit={(values) => {
//             editCourse(values);
//             console.log(values);
//           }}
//         >
//           {({
//             values,
//             errors,
//             touched,
//             dirty,
//             handleSubmit,
//             setFieldValue,
//             setFieldTouched,
//             isSubmitting,
//           }) => (
//             <Form onSubmit={handleSubmit}>
//               <Row className="gy-1 pt-75">
//                 <Col md={8} xs={12}>
//                   <Label className="form-label" for="title">
//                     عنوان دوره
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="title"
//                     id="title"
//                     placeholder="عنوان دوره"
//                     invalid={!!(touched.title && errors.title)}
//                   />
//                   <FormFeedback>{errors.title}</FormFeedback>
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="active">
//                     وضعیت فعالیت
//                   </Label>
//                   <Select
//                     inputId="active"
//                     isClearable={false}
//                     className="react-select"
//                     classNamePrefix="select"
//                     options={statusOptions}
//                     theme={selectThemeColors}
//                     value={statusOptions.find(
//                       (option) => option.value === values.active,
//                     )}
//                     onChange={(option) => setFieldValue("active", option.value)}
//                     onBlur={() => setFieldTouched("active", true)}
//                   />
//                 </Col>

//                 <Col xs={12}>
//                   <Label className="form-label" for="miniDescribe">
//                     توضیحات کوتاه
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="miniDescribe"
//                     id="miniDescribe"
//                     type="textarea"
//                     rows={2}
//                     placeholder="توضیحات کوتاه دوره"
//                   />
//                 </Col>

//                 <Col xs={12}>
//                   <Label className="form-label" for="describe">
//                     توضیحات کامل
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="describe"
//                     id="describe"
//                     type="textarea"
//                     rows={3}
//                     placeholder="توضیحات دوره"
//                   />
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="capacity">
//                     ظرفیت دوره
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="capacity"
//                     id="capacity"
//                     type="number"
//                     min={0}
//                     invalid={!!(touched.capacity && errors.capacity)}
//                   />
//                   <FormFeedback>{errors.capacity}</FormFeedback>
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="cost">
//                     هزینه دوره
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="cost"
//                     id="cost"
//                     type="number"
//                     min={0}
//                     invalid={!!(touched.cost && errors.cost)}
//                   />
//                   <FormFeedback>{errors.cost}</FormFeedback>
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="teacherName">
//                     استاد دوره
//                   </Label>
//                   <Input
//                     id="teacherName"
//                     value={initialDetails?.teacherName ?? ""}
//                   />
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="startTime">
//                     تاریخ شروع
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="startTime"
//                     id="startTime"
//                     type="date"
//                   />
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="endTime">
//                     تاریخ پایان
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="endTime"
//                     id="endTime"
//                     type="date"
//                     invalid={!!(touched.endTime && errors.endTime)}
//                   />
//                   <FormFeedback>{errors.endTime}</FormFeedback>
//                 </Col>

//                 <Col md={4} xs={12}>
//                   <Label className="form-label" for="courseStatusName">
//                     وضعیت دوره
//                   </Label>
//                   <Input
//                     id="courseStatusName"
//                     value={initialDetails?.courseStatusName ?? ""}
//                   />
//                 </Col>

//                 <Col xs={12}>
//                   <Label className="form-label" for="googleTitle">
//                     عنوان گوگل
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="googleTitle"
//                     id="googleTitle"
//                     placeholder="عنوان دوره در گوگل"
//                   />
//                 </Col>

//                 <Col md={6} xs={12}>
//                   <Label className="form-label" for="imageAddress">
//                     آدرس تصویر اصلی
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="imageAddress"
//                     id="imageAddress"
//                     placeholder="آدرس تصویر اصلی"
//                   />
//                 </Col>

//                 <Col md={6} xs={12}>
//                   <Label className="form-label" for="tumbImageAddress">
//                     آدرس تصویر بندانگشتی
//                   </Label>
//                   <Field
//                     as={Input}
//                     name="tumbImageAddress"
//                     id="tumbImageAddress"
//                     placeholder="آدرس تصویر بندانگشتی"
//                   />
//                 </Col>

//                 <Col xs={12} className="text-center mt-2 pt-50">
//                   <Button
//                     type="submit"
//                     className="me-1"
//                     color="primary"
//                     disabled={isSubmitting || !dirty}
//                   >
//                     ثبت تغییرات
//                   </Button>
//                   <Button
//                     type="button"
//                     color="secondary"
//                     outline
//                     onClick={toggle}
//                   >
//                     انصراف
//                   </Button>
//                 </Col>
//               </Row>
//             </Form>
//           )}
//         </Formik>
//       </ModalBody>
//     </Modal>
//   );
// };

// export default CourseEditModal;
