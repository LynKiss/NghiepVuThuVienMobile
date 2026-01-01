import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const ChartStatisticalPage = () => {
    const [categoryData, setCategoryData] = useState([]);
    const [productSalesData, setProductSalesData] = useState([]);
    const [dailySalesData, setDailySalesData] = useState({ labels: [], data: [] });
    const [monthlySalesData, setMonthlySalesData] = useState({ labels: [], data: [] });
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    useEffect(() => {
        fetchCategoryData();
        fetchProductSalesData();
        fetchSalesByDate();
    }, []);

    useEffect(() => {
        if (startDate && endDate) {
            fetchSalesByDate();
        }
    }, [startDate, endDate]);

    const fetchCategoryData = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/danh_muc');
            // Assuming each category has tong_so_luong_san_pham field
            setCategoryData(response.data);
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu danh mục:', error);
        }
    };

    const fetchProductSalesData = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/don_hang/with-details');
            const orders = response.data.filter((order) => order.order_status === 'Đã xử lý');
            // Aggregate sales quantity by product
            const salesMap = {};
            orders.forEach((order) => {
                if (!salesMap[order.product_name]) {
                    salesMap[order.product_name] = 0;
                }
                salesMap[order.product_name] += order.quantity || 0;
            });
            // Convert to array and sort descending
            const salesArray = Object.entries(salesMap)
                .map(([name, quantity]) => ({ name, quantity }))
                .sort((a, b) => b.quantity - a.quantity)
                .slice(0, 10); // top 10 products
            setProductSalesData(salesArray);
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu bán sản phẩm:', error);
        }
    };

    const fetchSalesByDate = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/don_hang/with-details');
            const orders = response.data.filter((order) => order.order_status === 'Đã xử lý');
            let filteredOrders = orders;
            if (startDate && endDate) {
                const start = new Date(startDate);
                const end = new Date(endDate);
                filteredOrders = orders.filter((order) => {
                    const orderDate = new Date(order.order_created_at);
                    return orderDate >= start && orderDate <= end;
                });
            }
            // Aggregate sales by day
            const dailyMap = {};
            filteredOrders.forEach((order) => {
                const date = new Date(order.order_created_at).toISOString().slice(0, 10);
                if (!dailyMap[date]) dailyMap[date] = 0;
                dailyMap[date] += order.quantity || 0;
            });
            const dailyLabels = Object.keys(dailyMap).sort();
            const dailyData = dailyLabels.map((label) => dailyMap[label]);
            setDailySalesData({ labels: dailyLabels, data: dailyData });

            // Aggregate sales by month
            const monthlyMap = {};
            filteredOrders.forEach((order) => {
                const date = new Date(order.order_created_at);
                const month = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
                if (!monthlyMap[month]) monthlyMap[month] = 0;
                monthlyMap[month] += order.quantity || 0;
            });
            const monthlyLabels = Object.keys(monthlyMap).sort();
            const monthlyData = monthlyLabels.map((label) => monthlyMap[label]);
            setMonthlySalesData({ labels: monthlyLabels, data: monthlyData });
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu thống kê theo ngày/tháng:', error);
        }
    };

    const categoryChartData = {
        labels: categoryData.map((cat) => cat.name),
        datasets: [
            {
                label: 'Số lượng có thể bán',
                data: categoryData.map((cat) => cat.tong_so_luong_san_pham || 0),
                backgroundColor: 'rgba(54, 162, 235, 0.6)'
            }
        ]
    };

    const productSalesChartData = {
        labels: productSalesData.map((item) => item.name),
        datasets: [
            {
                label: 'Số lượng bán ra',
                data: productSalesData.map((item) => item.quantity),
                backgroundColor: 'rgba(255, 99, 132, 0.6)'
            }
        ]
    };

    const dailySalesChartData = {
        labels: productSalesData.map((item) => item.name),
        datasets: [
            {
                label: 'Số lượng bán theo ngày',
                data: dailySalesData.data,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#E7E9ED', '#71B37C', '#F7464A', '#46BFBD'],
                hoverOffset: 30,
                borderWidth: 1,
                borderColor: '#fff',
                hoverBorderColor: '#000'
            }
        ]
    };

    const monthlySalesChartData = {
        labels: productSalesData.map((item) => item.name),
        datasets: [
            {
                label: 'Số lượng bán theo tháng',
                data: monthlySalesData.data,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#E7E9ED', '#71B37C', '#F7464A', '#46BFBD'],
                hoverOffset: 30,
                borderWidth: 1,
                borderColor: '#fff',
                hoverBorderColor: '#000'
            }
        ]
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Thống kê biểu đồ</h1>
            <div style={{ marginBottom: '40px' }}>
                <h2>Số lượng trong kho có thể đáp ứng mỗi loại</h2>
                <Bar data={categoryChartData} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ width: '48%' }}>
                    <h2>Số lượng bán nhiều theo ngày</h2>
                    <Pie data={dailySalesChartData} />
                </div>

                <div style={{ width: '48%' }}>
                    <h2>Số lượng bán nhiều theo tháng</h2>
                    <Pie data={monthlySalesChartData} />
                </div>
            </div>
        </div>
    );
};

export default ChartStatisticalPage;
