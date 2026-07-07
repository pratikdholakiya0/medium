import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider =({ children  })=>{
    const [accessToken, setAccessToken] = useState(null);
    const [isLogin, setisLogin] = useState();

    const refresh = async ()=>{
        const res = await fetch('http://localhost:3000/api/auth/refresh',{
            method: "POST",
            credentials: "include"
        });
        if(res.ok){
            const data = await res.json();
            setisLogin(true);
            setAccessToken(data.token)
        }
    }

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                setAccessToken,
                refresh,
                isLogin
            }}
        >
            {children }
        </AuthContext.Provider>
    );
}

export const useAuth = ()=> useContext(AuthContext);