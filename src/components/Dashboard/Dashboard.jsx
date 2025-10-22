import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { getStoredReadList } from "../../utility/addtodb";

// Color palette
const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#f43f5e", "#9333ea", "#06b6d4"];

// Triangle shape for bars
const getPath = (x, y, width, height) => {
  return `M${x},${y + height}
    C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
    ${x + width / 2},${y}
    C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width},${y + height}
    Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};


const Dashboard = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        // Get stored read list IDs
        const storedReadList = getStoredReadList();
        const storedReadListInt = storedReadList.map(id => parseInt(id));

        // Fetch all book data (assuming you have books.json or loader)
        fetch("/booksData.json")
        .then(res => res.json())
        .then(allBooks => {
            const readBooks = allBooks.filter(book => storedReadListInt.includes(book.bookId));
            // Prepare chart data
            const chartData = readBooks.map(book => ({
            name: book.bookName,
            pages: book.totalPages,
            }));
            setData(chartData);
        });
    }, []);

    return (
    <div className="my-12">
      <h2 className="text-3xl font-bold text-center mb-10">
        Pages To Read
      </h2>

      <div className="bg-base-200 p-6 rounded-xl shadow-sm">
        <ResponsiveContainer width="100%" height={500}>
          <BarChart
            data={data}
            margin={{ top: 70, right: 30, left: 10, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              angle={-15}
              textAnchor="end"
              interval={0}
              height={70}
            />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="pages"
              shape={<TriangleBar />}
              label={{ position: "top" }}
            >
              {data.map((_entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;