import { getCategoryIcon } from "../services/categoryIcons";

const CategorySpendingList = ({ data, type = 'expense', totalAmount }) => {
  
  return (
    <div className="d-flex flex-column gap-3">
      {data.map((item, index) => {
        const IconComponent = getCategoryIcon(item.icon);
        const percent = totalAmount > 0 ? Math.round((item.amount / totalAmount) * 100) : 0;
        
        return (
          <div
            key={`${item.category}-${index}`}
            className="d-flex align-items-center justify-content-between"
          >
            <div className="d-flex align-items-center gap-2">
              <div
                className="d-flex align-items-center justify-content-center"
                style={{
                  width: 36,
                  height: 36,
                  backgroundColor: item.color,
                  borderRadius: "50%",
                }}
              >
                <IconComponent width={20} height={20} color="#fff" />
              </div>
              <span className="fw-semibold small">{item.category}</span>
            </div>
            <div className="text-secondary" style={{ fontSize: "0.8rem" }}>
              {percent}% ({item.amount.toLocaleString("ko-KR")}원)
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategorySpendingList;