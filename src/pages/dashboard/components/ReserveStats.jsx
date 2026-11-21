import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import {
  Row,
  Col,
  Card,
  CardBody,
  CardText,
  CardTitle,
  CardHeader,
} from "reactstrap";

const ReserveStats = ({ data, isDark, colors }) => {
  const { t } = useTranslation();
  const total = data?.allReserve ?? 0;
  const accepted = data?.allReserveAccept ?? 0;
  const notAccepted = total - accepted;

  const acceptPercent = total ? (accepted / total) * 100 : 0;

  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";
  const trackColor = isDark ? "#3B4253" : "#EBE9F1";

  const options = {
    chart: {
      fontFamily: "inherit",
    },
    plotOptions: {
      radialBar: {
        size: 150,
        offsetY: 20,
        startAngle: -150,
        endAngle: 150,
        hollow: {
          size: "65%",
        },
        track: {
          background: trackColor,
          strokeWidth: "100%",
        },
        dataLabels: {
          name: {
            offsetY: -5,
            fontFamily: "inherit",
            fontSize: "1rem",
          },
          value: {
            offsetY: 15,
            fontFamily: "inherit",
            fontSize: "1.714rem",
            color: textColor,
          },
        },
      },
    },
    colors: [colors.danger.main],
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: [colors.primary.main],
        inverseColors: true,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    stroke: {
      dashArray: 8,
    },
    labels: [t("Acceptance Rate")],
  };

  const series = [acceptPercent];

  return (
    <Card>
      <CardHeader className="pb-0">
        <CardTitle tag="h4">{t("Reservation Status")}</CardTitle>
      </CardHeader>

      <CardBody>
        <Row>
          <Col sm="2" className="d-flex flex-column flex-wrap text-center text-body">
            <h1 className="font-large-2 fw-bolder mt-2 mb-0">{total}</h1>
            <CardText>{t("Total Reservations")}</CardText>
          </Col>

          <Col sm="10" className="d-flex justify-content-center">
            <Chart
              options={options}
              series={series}
              type="radialBar"
              height={270}
              id="reserve-stats-card"
            />
          </Col>
        </Row>

        <div className="d-flex justify-content-between mt-1 text-body">
          <div className="text-center">
            <CardText className="mb-50">{t("Not Accepted")}</CardText>
            <span className="font-large-1 fw-bold">{notAccepted}</span>
          </div>

          <div className="text-center">
            <CardText className="mb-50">{t("Accepted")}</CardText>
            <span className="font-large-1 fw-bold">{accepted}</span>
          </div>

          <div className="text-center">
            <CardText className="mb-50">{t("Canceled")}</CardText>
            <span className="font-large-1 fw-bold">—</span>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default ReserveStats;
