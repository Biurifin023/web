import { Route, Routes } from "react-router";
import { AppLayout } from "../components/AppLayout";
import { Dashboard } from "../Pages/Dashboard";
import { NotFound } from "../routes/notFound";
import { Refund } from "../Pages/Refund";

export function ManagerRoutes() {
    return (
        <Routes>
            <Route path="/" element={<AppLayout />}>
               <Route index element={<Dashboard />} />
               <Route path="refund/:id" element={<Refund />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}