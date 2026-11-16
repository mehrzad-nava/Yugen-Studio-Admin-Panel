import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import { Card, CardBody, CardTitle, CardHeader } from "reactstrap";

const UserRolesPieChart = ({ series = [0, 0, 0, 0] }) => {
  const { t } = useTranslation();
  const colors = {
    primary: "#7367F0",
    success: "#28C76F",
    danger: "#EA5455",
    warning: "#FF9F43",
  };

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
    },
    stroke: { width: 0 },
    colors: [colors.primary, colors.warning, colors.success, colors.danger],
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            total: {
              show: true,
              showAlways: true,
              label: t("Total Roles"),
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
