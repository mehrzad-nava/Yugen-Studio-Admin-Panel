import { Card, CardBody, Spinner } from "reactstrap";

const ChartLoading = () => {
  return (
    <Card>
      <CardBody
        className="d-flex align-items-center justify-content-center"
        style={{ height: 385 }}
      >
        <Spinner
          color="primary"
          style={{ width: "3rem", height: "3rem", borderWidth: "0.3rem" }}
        />
      </CardBody>
    </Card>
  );
};

export default ChartLoading;
