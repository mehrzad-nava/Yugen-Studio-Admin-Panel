import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import { Card, CardBody, CardTitle, CardHeader } from "reactstrap";

const UserStats = ({ series, colors, isDark }) => {
  const { t } = useTranslation();
  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";
  const trackColor = isDark ? "#3B4253" : "#EBE9F1";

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
          background: trackColor,
        },
        dataLabels: {
          value: {
            fontSize: "1rem",
            fontWeight: "500",
            offsetY: 5,
            color: textColor,
          },
          total: {
            show: true,
            label: t("Metrics"),
            fontSize: "1.286rem",
            fontWeight: "500",
            color: textColor,
            formatter: () => t("Users"),
          },
        },
      },
    },
    colors: [colors.primary.main, colors.success.main],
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
      markers: {
        strokeWidth: 0,
        offsetX: -2,
        offsetY: -1,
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
