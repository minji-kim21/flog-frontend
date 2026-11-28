import { useEffect, useState } from "react";
import axios from "axios";

export const useHolidayData = (year) => {
  const [holidays, setHolidays] = useState([]);

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        const response = await axios.get(
          "https://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/getHoliDeInfo",
          {
            params: {
              ServiceKey:
                "gU8Lr7/EXt70mCSk9vhT/z5jSqv6xyAkWIciJng43xb+rrbL7rMvDAXI3pHVjOpPnvYv9J+uzEojODTyT8uRJQ==",
              solYear: year,
              numOfRows: 100,
              _type: "json",
            },
          }
        );

        const rawItems = response.data?.response?.body?.items;
        const items = Array.isArray(rawItems?.item)
          ? rawItems.item
          : rawItems?.item
          ? [rawItems.item]
          : [];

        const formatted = items.map((item) => {
          const date = item.locdate.toString(); // ex: 20250210
          return `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`;
        });

        setHolidays(formatted);
      } catch (error) {
        console.error("공휴일 데이터 로드 실패:", error);
      }
    };

    fetchHolidays();
  }, [year]);

  return holidays;
};
