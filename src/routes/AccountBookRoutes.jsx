import { Route, Routes } from "react-router-dom";
import AccountBookHome from "../domains/accountbook/pages/AccountBookHome";
import AccountInsertPage from "../domains/accountbook/pages/AccountInsertPage";
import AccountSearchPage from "../domains/accountbook/pages/AccountSearchPage";
import AccountBookChart from "../domains/accountbook/pages/AccountBookChart";
import AccountBookSetting from "../domains/accountbook/pages/AccountBookSetting";
import AccountBookEdit from "../domains/accountbook/pages/AccountBookEdit";
import AccountBookCategoryEdit from "../domains/accountbook/pages/AccountBookCategoryEdit";
import AccountBookAi from "../domains/accountbook/pages/AccountBookAi";




export default function AccountBookRoutes (){
    return(
        <Routes>
            <Route/>
            {/* 예시 */}
            {/* <Route path="/domain1" element={<Domain1Main />} />
            <Route path="/domain1/detail" element={<Domain1Detail />} /> */}
            <Route path="" element={<AccountBookHome/>}/>
            <Route path="/insert" element={<AccountInsertPage/>}/>
            <Route path="/search" element={<AccountSearchPage/>}/>
            <Route path="/chart" element={<AccountBookChart/>}/>
            <Route path="/setting" element={<AccountBookSetting/>}/>
            <Route path="/edit/:id" element={<AccountBookEdit />} /> 
            <Route path="/ai" element={<AccountBookAi/>}/>
            <Route path="/category" element={<AccountBookCategoryEdit />} />
        </Routes>
    )
}
