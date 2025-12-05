import React, { useState } from 'react'
import styles from '../CSS/admindashboard.module.css'
import { UserPlus, Plus, Users, DollarSign, GraduationCap, FolderKanban, TriangleAlert } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";

function Admindashboard() {
  const [data, setData] = useState([
    { name: "Jan", value: 40 },
    { name: "Feb", value: 60 },
    { name: "Mar", value: 35 },
    { name: "Apr", value: 55 },
    { name: "May", value: 20 },
    { name: "Jun", value: 70 },
  ]);


  const dailyData = [
    { name: "Mon", value: 20 },
    { name: "Tue", value: 70 },
    { name: "Wed", value: 35 },
    { name: "Thu", value: 40 },
    { name: "Fri", value: 15 },
    { name: "Sat", value: 65 },
  ];

  const weeklyData = [
    { name: "Week 1", value: 50 },
    { name: "Week 2", value: 30 },
    { name: "Week 3", value: 80 },
    { name: "Week 4", value: 40 },
  ];

  const monthlyData = [
    { name: "Jan", value: 40 },
    { name: "Feb", value: 60 },
    { name: "Mar", value: 35 },
    { name: "Apr", value: 55 },
    { name: "May", value: 20 },
    { name: "Jun", value: 70 },
  ];



  const employees = [
    {
      name: "Sarah Johnson",
      status: "Active",
      role: "Senior Developer",
      projects: 3,
      issues: 1,
    },
    {
      name: "Michael Chen",
      status: "Active",
      role: "Product Manager",
      projects: 5,
      issues: 2,
    },
    {
      name: "Emily Rodriguez",
      status: "Training",
      role: "Junior Designer",
      projects: 4,
      issues: 0,
    },
    {
      name: "David Kim",
      status: "Active",
      role: "DevOps Engineer",
      projects: 4,
      issues: 3,
    },
  ];

  const statusTemplate = (row) => {
    const colors = {
      Active: "success",
      Training: "warning",
      Inactive: "danger",
    };
    return <Tag value={row.status} severity={colors[row.status]} />;
  };
  const handleDaily = () => {
    setActivegraph("daily");
    setData(dailyData);
  };

  const handleWeekly = () => {
    setActivegraph("weekly");
    setData(weeklyData);
  };

  const handleMonthly = () => {
    setActivegraph("monthly");
    setData(monthlyData);
  };
const employeeTemplate = (row) => {
  const initials = row.name.split(" ").map(n => n[0]).join("").toUpperCase();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      
      {/* Avatar Circle */}
      <div style={{
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        backgroundColor: "#E8EAF6",
        color: "#4F46E5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "14px",
        fontWeight: "600"
      }}>
        {initials}
      </div>

      {/* Name */}
      <span style={{ fontSize: "15px", color: "#0F172B" }}>
        {row.name}
      </span>
    </div>
  );
};


  const [activegraph, setActivegraph] = useState("monthly");
  return (
    <div className={styles.mainContainer}>
      <div className={styles.topcontainer}>
        <div className={styles.topleft}>
          <div className={styles.topleft1}> Dashboard</div>
          <div className={styles.topleft2}>Welcome back! Here's what's happening today.</div>

        </div>
        <div className={styles.topright}>
          <div className={styles.topright1}><UserPlus />Add Employee</div>
          <div className={styles.topright2}><Plus />Assign Task</div>
        </div>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardleft}>
            <div className={styles.cardleft1}>Total Employees</div>
            <div className={styles.cardleft2}>124</div>
            <div className={styles.cardleft3}>↑ 12% from last month</div>
          </div>
          <div className={styles.cardright}>
            <div className={styles.cardlogo1}><Users /></div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardleft}>
            <div className={styles.cardleft1}>Active & Paid</div>
            <div className={styles.cardleft2}>98</div>
            <div className={styles.cardleft3}></div>
          </div>
          <div className={styles.cardright}>
            <div className={styles.cardlogo2}><DollarSign /></div>
          </div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardleft}>
            <div className={styles.cardleft1}>Active & Training</div>
            <div className={styles.cardleft2}>18</div>
            <div className={styles.cardleft3}></div>
          </div>
          <div className={styles.cardright}>
            <div className={styles.cardlogo3}> <GraduationCap /></div>
          </div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardleft}>
            <div className={styles.cardleft1}>Total Projects</div>
            <div className={styles.cardleft2}>42</div>
            <div className={styles.cardleft3}></div>
          </div>
          <div className={styles.cardright}>
            <div className={styles.cardlogo1}><FolderKanban /></div>
          </div>
        </div>
      </div>
      <div className={styles.graphcontainer}>
        <div className={styles.graphleft}>
          <div className={styles.graphleft1}>Company Report</div>
          <div className={styles.graphleft2}>
            <div className={styles.graphtoggle}>
              <div className={`${styles.leftweekly} ${activegraph === "daily" ? styles.active : ""}`} onClick={handleDaily}>Daily</div>
              <div className={`${styles.leftweekly} ${activegraph === "weekly" ? styles.active : ""}`} onClick={handleWeekly}>Weekly</div>
              <div className={`${styles.leftweekly} ${activegraph === "monthly" ? styles.active : ""}`} onClick={handleMonthly}>Monthly</div>
            </div>
          </div>
          <div className={styles.graphleft3}>
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <AreaChart data={data}>

                  {/* Gradient Fill */}
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="10%" stopColor="#7C3AED" stopOpacity={0.4} />
                      <stop offset="90%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  {/* Light dotted grid */}
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />

                  {/* Bottom labels */}
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF" }}
                  />

                  {/* Smooth Purple Area */}
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#7C3AED"
                    strokeWidth={3}
                    fill="url(#colorValue)"
                  />

                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
        <div className={styles.graphright}>
          <div className={styles.graphrighttop}><TriangleAlert color='#FB2C36' />Red Flags</div>
          <div className={styles.graphrightbottom}>
            <div className={styles.graphright1}>
              <div className={styles.graphright2}>
                <div className={styles.graphrightperformance}>Missed Report</div>
                <div className={styles.graphrightname}>David Kim</div>
                <div className={styles.graphrightdate}>2025-11-23</div>
              </div>
              <div className={styles.graphright3}>
                <div className={styles.graphrightlevel}>high</div>
              </div>
            </div>
            <div className={styles.graphright1}>
              <div className={styles.graphright2}>
                <div className={styles.graphrightperformance}>Poor Performance</div>
                <div className={styles.graphrightname}>Lisa Anderson</div>
                <div className={styles.graphrightdate}>2025-11-20</div>
              </div>
              <div className={styles.graphright3}>
                <div className={styles.graphrightlevel}>medium</div>
              </div>
            </div>
            <div className={styles.graphright1}>
              <div className={styles.graphright2}>
                <div className={styles.graphrightperformance}>Inactive Account</div>
                <div className={styles.graphrightname}>John Doe</div>
                <div className={styles.graphrightdate}>2025-11-15</div>
              </div>
              <div className={styles.graphright3}>
                <div className={styles.graphrightlevel}>low</div>
              </div>
            </div>
            {/* <div className={styles.graphright1}></div>
            <div className={styles.graphright1}></div> */}
          </div>
        </div>
      </div>

      <div className={styles.tablecontainer}>
        <div className={styles.tabletop}>
        <div className={styles.tabletitle}>Recent Employees</div>
<div className={styles.viewall}>View All</div>
        </div>

        <DataTable
          value={employees}
          stripedRows
          paginator={false}
          rows={5}
        >
          <Column  header="Employee" body={employeeTemplate} sortable />
          <Column header="Status" body={statusTemplate} />
          <Column field="role" header="Role" sortable />
          <Column field="projects" header="Projects" />
          <Column field="issues" header="Issues" />
          <Column field="actions" header="Actions" />
        </DataTable>
      </div>
    </div>
  )
}

export default Admindashboard
