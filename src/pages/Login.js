// ** React Imports
import { Link } from "react-router-dom";

// ** Hooks
import { useSkin } from "@hooks/useSkin";
import { useLogin } from "@src/hooks/useLogin";

// ** Formik & Yup
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// ** Custom Components
import InputPasswordToggle from "@components/input-password-toggle";

// ** Reactstrap Imports
import {
  Row,
  Col,
  CardTitle,
  CardText,
  Label,
  Input,
  Button,
  FormFeedback,
  Spinner,
} from "reactstrap";

// ** Illustrations Imports
import illustrationsLight from "@src/assets/images/pages/login-v2.svg";
import illustrationsDark from "@src/assets/images/pages/login-v2-dark.svg";

// ** Styles
import "@styles/react/pages/page-authentication.scss";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string().required("وارد کردن ایمیل الزامی است"),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});
const Login = () => {
  const { skin } = useSkin();

  const source = skin === "dark" ? illustrationsDark : illustrationsLight;

  const { mutate: login, isPending } = useLogin();

  return (
    <div className="auth-wrapper auth-cover">
      <Row className="auth-inner m-0">
        <Link className="brand-logo" to="/" onClick={(e) => e.preventDefault()}>
          <svg viewBox="0 0 139 95" version="1.1" height="28">
            <path
              d="M-5.68434189e-14,2.84217094e-14 L39.1816085,2.84217094e-14 L69.3453773,32.2519224 L101.428699,2.84217094e-14 L138.784583,2.84217094e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L6.71554594,44.4188507 C2.46876683,39.9813776 0.345377275,35.1089553 0.345377275,29.8015838 C0.345377275,24.4942122 0.230251516,14.560351 -5.68434189e-14,2.84217094e-14 Z"
              className="text-primary"
              fill="currentColor"
            />
          </svg>

          <h2 className="brand-text text-primary ms-1">Bahr Academy</h2>
        </Link>

        {/* Login Illustration */}
        <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
          <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
            <img className="img-fluid" src={source} alt="Login Cover" />
          </div>
        </Col>

        {/* Login Form */}
        <Col
          className="d-flex align-items-center auth-bg px-2 p-lg-5"
          lg="4"
          sm="12"
        >
          <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
            <CardTitle tag="h2" className="fw-bold mb-1">
              Welcome to Bahr Academy! 👋
            </CardTitle>

            <CardText className="mb-2">
              Please sign in to your admin account
            </CardText>
            <Formik
              initialValues={{
                phoneOrGmail: "",
                password: "",
                rememberMe: false,
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => login(values)}
            >
              <Form className="auth-login-form mt-2">
                <div className="mb-1">
                  <Label className="form-label" for="phoneOrGmail">
                    Email or Phone Number
                  </Label>

                  <Field
                    as={Input}
                    type="text"
                    name="phoneOrGmail"
                    id="phoneOrGmail"
                    placeholder="Email or phone number"
                  />

                  <ErrorMessage
                    name="phoneOrGmail"
                    component="div"
                    className="text-danger mt-25"
                  />
                </div>

                <div className="mb-1">
                  <Label className="form-label" for="password">
                    Password
                  </Label>
                  <Field
                    as={InputPasswordToggle}
                    className="input-group-merge"
                    id="password"
                    name="password"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-danger mt-25"
                  />
                </div>

                <div className="form-check mb-1">
                  <Field type="checkbox" id="rememberMe" name="rememberMe" />

                  <Label className="form-check-label" for="rememberMe">
                    Remember Me
                  </Label>
                </div>

                {/* Submit Button */}
                <Button type="submit" color="primary" disabled={isPending}>
                  {isPending ? (
                    <>
                      <Spinner size="sm" className="me-50" />
                      Signing in...
                    </>
                  ) : (
                    "Sign in"
                  )}
                </Button>
              </Form>
            </Formik>
          </Col>
        </Col>
      </Row>
    </div>
  );
};

export default Login;
