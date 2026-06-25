import { Routes, Route } from "react-router";
import { AuthLayout } from "../components/auth.layout";
import { SignIn } from "../Pages/SignIn";
import { SignUp } from "../Pages/SignUp";   
import { NotFound } from "./notFound";

export function AuthRoutes() {
    return (
        <Routes>
            <Route path="/" element={<AuthLayout />}>
                <Route index element={<SignIn />} />
                <Route path="signup" element={<SignUp />} />    
            </Route>
                
                <Route path="*" element={<NotFound />} />
        </Routes>
    )
}