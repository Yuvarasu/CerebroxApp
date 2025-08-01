// /data/mockData.js

export const mockAlerts = [
  { id: '1', type: 'Accident', location: 'MG Road', time: '5 min ago', status: 'Live' },
  { id: '2', type: 'Illegal Parking', location: 'Park Street', time: '10 min ago', status: 'Resolved' },
  { id: '3', type: 'Red-Light Violation', location: 'High Street', time: '15 min ago', status: 'Live' },
  { id: '4', type: 'Ambulance Detected', location: 'Main Bypass', time: '2 min ago', status: 'Live' },
];

export const mockChallans = [
  { id: 'c1', vehicle: 'TN04CR5061', violation: 'Illegal Parking', time: '5 min ago', amount: '₹200' },
  { id: 'c2', vehicle: 'TN07AB1234', violation: 'Red-Light Jump', time: '10 min ago', amount: '₹500' },
  { id: 'c3', vehicle: 'KA01DE5678', violation: 'No Helmet', time: '15 min ago', amount: '₹1000' },
];

export const mockChatMessages = [
  { id: 'm1', sender: 'Path Pilot', message: 'Traffic heavy near sector 7.', time: '10:00 AM', isSelf: false },
  { id: 'm2', sender: 'You', message: 'Acknowledged. Sending backup.', time: '10:01 AM', isSelf: true },
  { id: 'm3', sender: 'Path Pilot', message: 'Signal override needed at main junction.', time: '10:05 AM', isSelf: false },
];

export const mockVehicleData = {
  'TN04CR5061': {
    registration: 'TN04CR5061',
    owner: 'John Doe',
    model: 'Honda City',
    color: 'White',
    trafficHistory: ['2023-01-15: Speeding', '2024-03-20: Illegal Parking'],
  },
  'TN07AB1234': {
    registration: 'TN07AB1234',
    owner: 'Jane Smith',
    model: 'Maruti Swift',
    color: 'Red',
    trafficHistory: ['2024-06-01: Red-Light Jump'],
  },
};