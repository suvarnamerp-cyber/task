"use client";

import React from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

// Demo data
const chartData = [
  { name: "Jan", Sales: 4000, Revenue: 2400, Users: 240 },
  { name: "Feb", Sales: 3000, Revenue: 1398, Users: 221 },
  { name: "Mar", Sales: 2000, Revenue: 9800, Users: 229 },
  { name: "Apr", Sales: 2780, Revenue: 3908, Users: 200 },
  { name: "May", Sales: 1890, Revenue: 4800, Users: 218 },
  { name: "Jun", Sales: 2390, Revenue: 3800, Users: 250 },
  { name: "Jul", Sales: 3490, Revenue: 4300, Users: 300 },
];

const pieData = [
  { name: "Admin", value: 4, fill: "#0088FE" },
  { name: "Sales", value: 8, fill: "#00C49F" },
  { name: "Accounts", value: 3, fill: "#FFBB28" },
  { name: "Partner", value: 5, fill: "#FF8042" },
];

const logs = [
  { id: 1, timestamp: "2026-02-17 10:12", user: "Alice", action: "Added property", propertyId: "P-101" },
  { id: 2, timestamp: "2026-02-17 11:00", user: "Bob", action: "Edited price", propertyId: "P-102" },
  { id: 3, timestamp: "2026-02-17 12:30", user: "Charlie", action: "Deleted listing", propertyId: "P-103" },
];

export default function AllChartsDemo() {
  return (
    <Box
      sx={{
        height: "100vh",
        overflowY: "auto",
        padding: 4,
        bgcolor: "background.default",
      }}
    ><TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Action</TableCell>
              <TableCell>Property ID</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs.map(log => (
              <TableRow key={log.id}>
                <TableCell>{log.timestamp}</TableCell>
                <TableCell>{log.user}</TableCell>
                <TableCell>{log.action}</TableCell>
                <TableCell>{log.propertyId}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Stack spacing={6}>
        <Typography variant="h4">All Charts Dashboard</Typography>

        {/* Line Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Line Chart - Sales & Revenue</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Sales" stroke="#8884d8" />
              <Line type="monotone" dataKey="Revenue" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </Paper>

        {/* Bar Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Bar Chart - Users</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Users" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        {/* Stacked Bar Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Stacked Bar Chart - Sales & Revenue</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Sales" stackId="a" fill="#8884d8" />
              <Bar dataKey="Revenue" stackId="a" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        {/* Area Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Area Chart - Sales & Revenue</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="Sales" stackId="1" stroke="#8884d8" fill="#8884d8" />
              <Area type="monotone" dataKey="Revenue" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
            </AreaChart>
          </ResponsiveContainer>
        </Paper>

        {/* Pie Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Pie Chart - Roles Distribution</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                dataKey="value"
              />
            </PieChart>
          </ResponsiveContainer>
        </Paper>

        {/* Radar Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Radar Chart - Roles</Typography>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={pieData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis />
              <Radar
                name="Roles"
                dataKey="value"
                stroke="#8884d8"
                fill="#8884d8"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Paper>

        {/* Scatter Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Scatter Chart - Users vs Sales</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid />
              <XAxis dataKey="Sales" name="Sales" />
              <YAxis dataKey="Users" name="Users" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={chartData} fill="#8884d8" />
            </ScatterChart>
          </ResponsiveContainer>
        </Paper>

        {/* Composed Chart */}
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h6">Composed Chart - Sales, Revenue & Users</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Sales" barSize={20} fill="#8884d8" />
              <Line type="monotone" dataKey="Revenue" stroke="#82ca9d" />
              <Scatter dataKey="Users" fill="red" />
            </ComposedChart>
          </ResponsiveContainer>
        </Paper>
      </Stack>
    </Box>
  );
}