import { useState } from "react";

const CategorySpendingBar = ({ data }) => {
  const [showAll, setShowAll] = useState(false);
  const topData = data.slice(0, 5);
  const visibleData = showAll ? data : topData;

  return (
    <div>
      <CategorySpendingBar data={topData} />
      <CategorySpendingList data={visibleData} />
      {data.length > 5 && (
        <div className="text-center mt-3">
          <button
            className="border-0 bg-transparent fw-bold text-dark small"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "접기 ▲" : "더보기 ▼"}
          </button>
        </div>
      )}
    </div>
  );
};

export default CategorySpendingBar;