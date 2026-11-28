import SvgAirplane from "/src/commons/icons/Airplane.jsx";
import SvgArrowGrow from "/src/commons/icons/ArrowGrow.jsx";
import SvgAssetEdit from "/src/commons/icons/AssetEdit.jsx";
import SvgBeauty from "/src/commons/icons/Beauty.jsx";
import SvgDonate from "/src/commons/icons/Donate.jsx";
import SvgBeer from "/src/commons/icons/Beer1.jsx";
import SvgCart from "/src/commons/icons/Cart.jsx";
import SvgConvenienceStore from "/src/commons/icons/ConvenienceStore.jsx";
import SvgCoffee1 from "/src/commons/icons/Coffee1.jsx";
import SvgDotdotdot from "/src/commons/icons/Dotdotdot1.jsx";
import SvgFolder from "/src/commons/icons/Folder.jsx";
import SvgFood1 from "/src/commons/icons/Food1.jsx";
import SvgGame from "/src/commons/icons/GamePad.jsx";
import SvgGift from "/src/commons/icons/Gift.jsx";
import SvgGym1 from "/src/commons/icons/Gym1.jsx";
import SvgHeart from "/src/commons/icons/Heart.jsx";
import SvgHobby from "/src/commons/icons/Hobby.jsx";
import SvgHome from "/src/commons/icons/House.jsx";
import SvgMoney from "/src/commons/icons/Money.jsx";
import SvgMoney1 from "/src/commons/icons/Money1.jsx";
import SvgOtt from "/src/commons/icons/Ott.jsx";
import SvgPet from "/src/commons/icons/Pet.jsx";
import SvgPharmacyCircledCross from "/src/commons/icons/PharmacyCircledCross.jsx";
import SvgPiggyBank from "/src/commons/icons/PiggyBank.jsx";
import SvgShirt from "/src/commons/icons/Shirt.jsx";
import SvgSmoking from "/src/commons/icons/Smoking.jsx";
import SvgSubway from "/src/commons/icons/Subway.jsx";
import SvgTicket from "/src/commons/icons/Ticket.jsx";
import SvgUtilityBill from "/src/commons/icons/PageFlip.jsx";
import SvgWifi from "/src/commons/icons/Wifi.jsx";
import SvgFinancialIncome from "../../../../commons/icons/FinancialIncome";
import SvgDotdotdot2 from "../../../../commons/icons/dotdotdot2";
// ... 다른 아이콘들도 여기에 추가합니다.

const iconMap = {
  folder: SvgFolder, // default icon

  // 📥 입금
  salary: SvgMoney, // 월급
  saving: SvgPiggyBank, // 적금/저축
  financialIncome: SvgFinancialIncome, // 금융소득
  assetEdit: SvgAssetEdit, // 자산 수정
  allowance: SvgMoney1, // 용돈
  incomeETC: SvgDotdotdot, // 기타 입금

  // 💸 지출
  food: SvgFood1, // 식비
  alcohol: SvgBeer, // 음주
  travel: SvgAirplane, // 여행
  beauty: SvgBeauty, // 미용
  shopping: SvgCart, // 쇼핑
  fashion: SvgShirt, // 패션
  present: SvgGift, // 선물
  game: SvgGame, // 게임
  health: SvgPharmacyCircledCross, // 건강
  workout: SvgGym1, // 운동
  housing: SvgHome, // 주거비
  communication: SvgWifi, // 통신비
  cafe: SvgCoffee1, // 카페
  smoking: SvgSmoking, // 흡연
  culture: SvgTicket, // 문화생활
  pet: SvgPet, // 반려동물
  ott: SvgOtt, // OTT 구독
  date: SvgHeart, // 데이트
  utilityBill: SvgUtilityBill, // 공과금
  subway: SvgSubway, // 대중교통
  hobby: SvgHobby, // 취미생활
  expenseETC: SvgDotdotdot2, // 기타 지출
  donate: SvgDonate, // 기부
  convenienceStore: SvgConvenienceStore, // 편의점
};

/**
 * Returns an icon component for a given category name.
 * @param {string} iconIdentifier - The icon identifier string from the backend (e.g., 'food').
 * @returns {React.ComponentType} A React component for the icon.
 */
export const getCategoryIcon = (iconIdentifier) => {
  if (!iconIdentifier) {
    return SvgFolder;
  }

  const IconComponent = iconMap[iconIdentifier];
  if (IconComponent) {
    return IconComponent;
  }

  return SvgFolder; // 매칭되는 아이콘이 없으면 기본 폴더 아이콘을 반환합니다.
};
