import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import { Card, CardBody, CardTitle, CardHeader } from "reactstrap";

const UserRolesPieChart = ({ series = [0, 0, 0, 0], isDark, colors }) => {
  const { t } = useTranslation();

  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";

  const options = {
    chart: {
      fontFamily: "inherit",
      toolbar: {
        show: false,
      },
    },
    labels: ["Admin", "Teacher", "Student", "SuperAdmin"],
    dataLabels: {
      enabled: false,
    },
    legend: {
      fontFamily: "inherit",
      show: true,
      position: "bottom",
      labels: {
        colors: textColor,
      },
      markers: {
        strokeWidth: 0,
        offsetX: -2,
        offsetY: 0,
      },
    },
    stroke: { width: 0 },
    colors: [
      colors.primary.main,
      colors.warning.main,
      colors.success.main,
      colors.danger.main,
    ],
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
              label: t("Total Roles"),
              color: textColor,
              formatter: () =>
                series.reduce((total, count) => total + count, 0),
            },
          },
        },
      },
    },
  };

  return (
    <Card>
      <CardHeader className="align-items-end">
        <CardTitle tag="h4">{t("User Role Distribution")}</CardTitle>
      </CardHeader>
      <CardBody>
        <Chart options={options} series={series} type="donut" height={300} />
      </CardBody>
    </Card>
  );
};

export default UserRolesPieChart;
