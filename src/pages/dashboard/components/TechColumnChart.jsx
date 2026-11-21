import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";
import { Card, CardHeader, CardTitle, CardBody, CardText } from "reactstrap";

const TechColumnChart = ({ data = [], isDark }) => {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === "rtl";

  const technologies = data
    .filter((tech) => tech.countUsed > 0)
    .sort(
      isRTL
        ? (a, b) => a.countUsed - b.countUsed
        : (a, b) => b.countUsed - a.countUsed,
    );

  const textColor = isDark ? "#B4B7BD" : "#6E6B7B";
  const gridColor = isDark ? "#3B4253" : "#EBE9F1";

  const options = {
    chart: {
      fontFamily: "inherit",
      type: "bar",
      parentHeightOffset: 0,
      foreColor: textColor,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "70%",
        borderRadius: 6,
        borderRadiusApplication: "end",
        dataLabels: {
          position: "top",
        },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -18,
      style: {
        colors: [textColor],
      },
    },
    colors: ["#7367F0"],
    stroke: {
      show: true,
      colors: ["transparent"],
    },
    grid: {
      borderColor: gridColor,
      xaxis: {
        lines: {
          show: true,
        },
      },
    },
    xaxis: {
      categories: technologies.map((tech) => tech.techName),
      labels: {
        rotate: -45,
        trim: false,
        offsetY: 5,
        style: {
          colors: technologies.map(() => textColor),
          fontSize: 15,
        },
      },
    },
    fill: {
      opacity: 1,
    },
    yaxis: {
      opposite: isRTL,
      min: 0,
      decimalsInFloat: 0,
      labels: {
        style: {
          colors: [textColor],
        },
      },
    },
    tooltip: {
      theme: isDark ? "dark" : "light",
    },
  };

  const series = [
    {
      name: t("Courses"),
      data: technologies.map((tech) => tech.countUsed),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle tag="h4">{t("Technology Report")}</CardTitle>
          <CardText className="text-muted font-small-3">
            {t("Courses by Technology")}
          </CardText>
        </div>
      </CardHeader>
      <CardBody>
        <Chart options={options} series={series} type="bar" height={350} />
      </CardBody>
    </Card>
  );
};

export default TechColumnChart;
