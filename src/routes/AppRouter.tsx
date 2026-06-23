import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FramesPage } from "../pages/framespage";
import { HomePage } from "../pages/homepage";
import { TransactionPage } from "../pages/transactionspage";
import { UsersPage } from "../pages/userspage";

export const AppRouter = () => {
    return(
        <BrowserRouter>
            <Routes>
                <Route 
                path = "/" 
                element={<HomePage/>}
                />
                <Route 
                path = "/aros"
                element={<FramesPage/>}
                />
                 <Route 
                path = "/usuarios"
                element={<UsersPage/>}
                />
                 <Route 
                path = "/ventas"
                element={<TransactionPage/>}
                />
            </Routes>
        </BrowserRouter>
    );
};