"use client";
import { UserRound, CookingPot, DollarSign } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import type { Chart as ChartInstance } from "chart.js";
import Image from "next/image";
import { useSidebar } from "@/contexts/SidebarContext";

export default function Home() {
  const { isOpen } = useSidebar();
  const [isChartLoading, setIsChartLoading] = useState(false);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<ChartInstance | null>(null);
  const lineChartRef = useRef<HTMLCanvasElement>(null);
  const lineChartInstanceRef = useRef<ChartInstance | null>(null);
  const doughnutWrapperRef = useRef<HTMLDivElement>(null);
  const lineWrapperRef = useRef<HTMLDivElement>(null);

  const doughnutData = {
    labels: ["Makanan Utama", "Minuman", "Dessert", "Add-on"],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    resizeDelay: 0,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const lineChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Visitors",
        data: [120, 150, 180, 200, 240, 220, 260],
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        tension: 0.35,
        pointBackgroundColor: "#3B82F6",
        pointBorderWidth: 2,
        fill: true,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    resizeDelay: 0,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          color: "#e5e7eb",
        },
        ticks: {
          stepSize: 50,
        },
      },
    },
  };

  useEffect(() => {
    // Set loading state
    setIsChartLoading(true);
    
    // Destroy existing charts
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
      chartInstanceRef.current = null;
    }

    if (lineChartInstanceRef.current) {
      lineChartInstanceRef.current.destroy();
      lineChartInstanceRef.current = null;
    }

    // Small delay to ensure container has new width
    const timer = setTimeout(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext("2d");
        if (ctx) {
          chartInstanceRef.current = new Chart(ctx, {
            type: "doughnut",
            data: doughnutData,
            options: doughnutOptions,
          });
        }
      }

      if (lineChartRef.current) {
        const ctx = lineChartRef.current.getContext("2d");
        if (ctx) {
          lineChartInstanceRef.current = new Chart(ctx, {
            type: "line",
            data: lineChartData,
            options: lineChartOptions,
          });
        }
      }
      
      // Remove loading state after charts are created
      setIsChartLoading(false);
    }, 350);

    // Simple resize handling
    const handleResize = () => {
      setTimeout(() => {
        if (chartInstanceRef.current) {
          chartInstanceRef.current.resize();
        }
        if (lineChartInstanceRef.current) {
          lineChartInstanceRef.current.resize();
        }
      }, 50);
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      chartInstanceRef.current?.destroy();
      chartInstanceRef.current = null;
      lineChartInstanceRef.current?.destroy();
      lineChartInstanceRef.current = null;
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]); // Re-create charts when sidebar state changes

  return (
    <div className="flex flex-1 flex-col gap-8 w-full min-h-full bg-[#f1f1f1] px-10 py-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="bg-white shadow px-6 py-8 rounded-2xl flex flex-row items-center justify-center gap-6">
          <DollarSign className="w-16 h-16 text-black" />
          <div>
            <h1 className="text-xl font-semibold">Today Income</h1>
            <p>$100.00</p>
          </div>  
        </div>
        <div className="bg-white shadow px-6 py-8 rounded-2xl flex flex-row items-center justify-center gap-6">
          <UserRound className="w-16 h-16 text-black" />
          <div>
            <h1 className="text-xl font-semibold">tes2</h1>
            <p>tes2</p>
          </div>
        </div>
        <div className="bg-white shadow px-6 py-8 rounded-2xl flex flex-col items-center">
          <CookingPot className="w-16 h-16 text-black mb-4" />
          <h1>tes2</h1>
        </div>
        <div className="bg-white shadow px-6 py-8 rounded-2xl flex flex-col items-center">
          <CookingPot className="w-16 h-16 text-black mb-4" />
          <h1>tes2</h1>
        </div>
      </div>
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="bg-white shadow p-8 rounded-2xl md:w-[40%]">
          <h2 className="text-lg font-semibold mb-4">Food Categories</h2>
          <div ref={doughnutWrapperRef} className="h-64 relative transition-opacity duration-200" key={`doughnut-${isOpen}`} style={{ opacity: isChartLoading ? 0.5 : 1 }}>
            <canvas ref={chartRef} className="w-full h-full"></canvas>
            {isChartLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white shadow p-8 rounded-2xl flex-1">
          <h2 className="text-lg font-semibold mb-4">Visitor Trend</h2>
          <div ref={lineWrapperRef} className="h-64 relative transition-opacity duration-200" key={`line-${isOpen}`} style={{ opacity: isChartLoading ? 0.5 : 1 }}>
            <canvas ref={lineChartRef} className="w-full h-full"></canvas>
            {isChartLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-8">
          <h2 className="text-lg font-semibold mb-4">Testimoni</h2>
          <div className="h-64 overflow-y-auto">
            <div className="flex flex-row items-center gap-4 mb-3">
              <Image src="/path/to/image1.jpg" alt="Testimoni 1" width={20} height={20} className="rounded-full bg-gray-600 w-10 h-10" />
              <div className="flex flex-col">
                <p className="font-semibold">Tes Lorem Ipsum</p>
                <p className="text-sm">Enak Banget yaaaa</p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-4 mb-3">
              <Image src="/path/to/image1.jpg" alt="Testimoni 1" width={20} height={20} className="rounded-full bg-gray-600 w-10 h-10" />
              <div className="flex flex-col">
                <p className="font-semibold">Tes Lorem Ipsum</p>
                <p className="text-sm">Enak Banget yaaaa</p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-4 mb-3">
              <Image src="/path/to/image1.jpg" alt="Testimoni 1" width={20} height={20} className="rounded-full bg-gray-600 w-10 h-10" />
              <div className="flex flex-col">
                <p className="font-semibold">Tes Lorem Ipsum</p>
                <p className="text-sm">Enak Banget yaaaa</p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-4 mb-3">
              <Image src="/path/to/image1.jpg" alt="Testimoni 1" width={20} height={20} className="rounded-full bg-gray-600 w-10 h-10" />
              <div className="flex flex-col">
                <p className="font-semibold">Tes Lorem Ipsum</p>
                <p className="text-sm">Enak Banget yaaaa</p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-4 mb-3">
              <Image src="/path/to/image1.jpg" alt="Testimoni 1" width={20} height={20} className="rounded-full bg-gray-600 w-10 h-10" />
              <div className="flex flex-col">
                <p className="font-semibold">Tes Lorem Ipsum</p>
                <p className="text-sm">Enak Banget yaaaa</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-8">
          <h2 className="text-lg font-semibold mb-4">Favorite Menu</h2>
          <div className="bg-gray-50 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Menu</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Rating</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="p-4">Nasi Goreng</td>
                  <td className="p-4">4.5</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="p-4">Mie Ayam</td>
                  <td className="p-4">4.2</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="p-4">Es Teh Manis</td>
                  <td className="p-4">4.7</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">Puding Coklat</td>
                  <td className="p-4">4.3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-8">
        <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
        <div className="bg-gray-50 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Order ID</th>
                <th className="text-left p-4 font-semibold text-gray-700">Customer</th>
                <th className="text-left p-4 font-semibold text-gray-700">Date</th>
                <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                <th className="text-left p-4 font-semibold text-gray-700">Total</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="p-4">#1001</td>
                <td className="p-4">John Doe</td>
                <td className="p-4">2024-06-01</td>
                <td className="p-4">Completed</td>
                <td className="p-4">$25.00</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-4">#1002</td>
                <td className="p-4">Jane Smith</td>
                <td className="p-4">2024-06-02</td>
                <td className="p-4">Pending</td>
                <td className="p-4">$30.00</td>
              </tr>
            </tbody>  
          </table>
        </div>
      </div>
    </div>
  );
}
