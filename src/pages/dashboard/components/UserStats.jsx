import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import { Card, CardBody, CardTitle, CardHeader } from "reactstrap";

const UserStats = ({ series }) => {
  const { t } = useTranslation();
  const colors = {
    primary: "#7367F0",
    success: "#28C76F",
  };

  const options = {
    labels: [t("Active Users"), t("Profile Completion")],
    plotOptions: {
      radialBar: {
        size: 150,
        hollow: {
          size: "55%",
        },
        track: {
          strokeWidth: "100%",
          margin: 5,
        },
        dataLabels: {
          value: {
            fontSize: "1rem",
            fontWeight: "500",
            offsetY: 5,
          },
          total: {
            show: true,
            label: t("Metrics"),
            fontSize: "1.286rem",
            fontWeight: "500",
            formatter: () => t("Users"),
          },
        },
      },
    },
    colors: [colors.primary, colors.success],
    stroke: {
      lineCap: "butt",
    },
    legend: {
      fontFamily: "inherit",
      show: true,
      position: "bottom",
      labels: {
        useSeriesColors: true,
      },
    },
    chart: {
      fontFamily: "inherit",
      dropShadow: {
        enabled: true,
        blur: 3,
        left: 1,
        top: 1,
        opacity: 0.1,
      },
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle tag="h4">{t("Key User Metrics")}</CardTitle>
      </CardHeader>
      <CardBody>
        <Chart
          options={options}
          series={series}
          type="radialBar"
          height={300}
        />
      </CardBody>
    </Card>
  );
};

export default UserStats;
