// Layout.jsx
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div
            style={{
                minHeight: "100vh",
                // BottomNavigation 높이만큼 여백
                paddingBottom: "calc(3.5rem + env(safe-area-inset-bottom))",
            }}
        >
            <Outlet />
        </div>
    );
}
