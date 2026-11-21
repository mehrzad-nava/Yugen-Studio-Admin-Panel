import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import { Card, CardBody, CardTitle, CardHeader, CardText } from "reactstrap";

const CourseStats = ({ series = [0, 0, 0, 0], totalCount = 0, isDark }) => {
  const { t } = useTranslation();
  const colors = {
    primary: "#7367F0",
    success: "#28C76F",
    danger: "#EA5455",
  };
  const strokeColor = isDark ? "#283046" : "#F8F8F8";
  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";

  const options = {
    chart: {
      fontFamily: "inherit",
      foreColor: textColor,
      toolbar: {
        show: false,
      },
    },
    labels: [t("Ongoing"), t("Inactive"), t("Expired")],
    dataLabels: {
      enabled: true,
      formatter: (value) => `${Math.round(value)}%`,
      style: {
        colors: ["#FFFFFF"],
      },
    },
    legend: {
      show: true,
      position: "bottom",
      fontFamily: "inherit",
      labels: {
        colors: textColor,
      },
      markers: {
        strokeWidth: 0,
        offsetX: -2,
        offsetY: -1,
      },
    },
    stroke: {
      width: 2,
      colors: [strokeColor],
    },
    colors: [colors.primary, colors.success, colors.danger],
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            name: {
              color: textColor,
            },
            value: {
              color: textColor,
            },
            total: {
              show: true,
              showAlways: true,
              label: t("Total Courses"),
              color: textColor,
              formatter: () => `${totalCount} ${t("Course")}`,
            },
          },
        },
      },
    },
  };

  return (
    <Card>
      <CardHeader className="align-items-end">
        <div>
          <CardTitle tag="h4" className="mb-0">
            {t("Courses Status")}
          </CardTitle>
          <CardText className="text-muted font-small-2 mb-0">
            {t("Detailed Stats Courses")}
          </CardText>
        </div>
      </CardHeader>
      <CardBody>
        <Chart options={options} series={series} type="donut" height={300} />
      </CardBody>
    </Card>
  );
};

export default CourseStats;
