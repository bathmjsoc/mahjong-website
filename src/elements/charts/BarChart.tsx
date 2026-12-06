import type { ApexOptions } from "apexcharts";
import ReactApexChart from "react-apexcharts";
import type { ChartData } from "@/lib/types";

type BarChartProps = {
  data: ChartData[];
  title?: string;
};

export function BarChart({ data, title }: BarChartProps) {
  const series = data.map((item) => ({
    name: item.title,
    data: Object.entries(item.data).map(([name, data]) => ({
      x: name,
      y: data,
    })),
  }));

  const options: ApexOptions = {
    chart: {
      type: "bar",
      fontFamily: "Helvetica",
      toolbar: {
        export: {
          scale: 3,
        },
      },
    },
    title: {
      text: title,
      align: "center",
      style: { fontSize: "20px", color: "#35363a" },
    },
    colors: ["#285d33"],
    dataLabels: {
      enabled: true,
      offsetX: 20,
      style: {
        colors: ["#35363a"],
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 5,
        borderRadiusApplication: "end",
        dataLabels: {
          position: "top",
        },
      },
    },
    states: {
      hover: {
        filter: {
          type: "none",
        },
      },
    },
    tooltip: {
      enabled: false,
    },
    xaxis: {
      labels: {
        hideOverlappingLabels: false,
      },
    },
    yaxis: {
      labels: {
        maxWidth: 240,
      },
    },
  };

  return (
    <ReactApexChart
      className="bg-secondary rounded-lg"
      height="100%"
      options={options}
      series={series}
      type="bar"
      width="100%"
    />
  );
}
