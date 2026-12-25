
export const dashboardMetrics = [
  {
    title: "Total Voltage",
    value: "1.81",
    unit: "V",
    description: "Sum of signed cell voltages",
  },
  {
    title: "Total Current",
    value: "120",
    unit: "µA",
    description: "Current stack output",
  },
  {
    title: "Total Power",
    value: "217.2",
    unit: "µW",
    description: "Calculated output power",
  },
  {
    title: "Active Experiments",
    value: "02",
    unit: "",
    description: "Currently running",
  },
];

export const voltageReadings = [
  { time: "09:00", voltage: 1.34 },
  { time: "10:00", voltage: 1.44 },
  { time: "11:00", voltage: 1.54 },
  { time: "12:00", voltage: 1.49 },
  { time: "13:00", voltage: 1.61 },
  { time: "14:00", voltage: 1.71 },
  { time: "15:00", voltage: 1.81 },
];

export const currentReadings = [
  { time: "09:00", current: 85 },
  { time: "10:00", current: 92 },
  { time: "11:00", current: 105 },
  { time: "12:00", current: 98 },
  { time: "13:00", current: 110 },
  { time: "14:00", current: 115 },
  { time: "15:00", current: 120 },
];

export const cellReadings = [
  { id: "MFC-01", voltage: 0.32, status: "Working" },
  { id: "MFC-02", voltage: 0.28, status: "Working" },
  { id: "MFC-03", voltage: 0.04, status: "Low Voltage" },
  { id: "MFC-04", voltage: -0.12, status: "Reversing" },
  { id: "MFC-05", voltage: 0.35, status: "Working" },
  { id: "MFC-06", voltage: 0.31, status: "Working" },
  { id: "MFC-07", voltage: 0.29, status: "Working" },
  { id: "MFC-08", voltage: 0.34, status: "Working" },
];

export const recentExperiments = [
  {
    id: "EXP-001",
    name: "Onion Waste MFC",
    date: "22 Dec 2026",
    cells: 8,
    status: "Running",
  },
  {
    id: "EXP-002",
    name: "Potato Waste MFC",
    date: "20 Dec 2026",
    cells: 4,
    status: "Completed",
  },
  {
    id: "EXP-003",
    name: "Vegetable Waste MFC",
    date: "18 Dec 2026",
    cells: 6,
    status: "Running",
  },
];
