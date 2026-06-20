import React from 'react';
import { getStatusBadgeClasses } from '../utils/statusUtils';

const StatusBadge = ({ status }) => {
  return <span className={`badge ${getStatusBadgeClasses(status)}`}>{status}</span>;
};

export default StatusBadge;
