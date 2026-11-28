import React from 'react';

const CategoryLegend = ({ data = [] }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {data.map((item) => (
        <div key={item.id} className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2 text-truncate">
            <span
              style={{ width: '10px', height: '10px', backgroundColor: item.color, borderRadius: '50%', flexShrink: 0 }}
            />
            <span className="small text-truncate" title={item.name}>{item.name}</span>
          </div>
          <span className="fw-semibold small text-nowrap ps-2">{item.percent}%</span>
        </div>
      ))}
    </div>
  );
};

export default CategoryLegend;