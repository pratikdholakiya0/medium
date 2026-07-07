const BASE_URL = "http://localhost:3000";

const register = async (user)=>{
    return await fetch(`${BASE_URL}/api/auth/register`,{
        method: "POST",
        headers:{
            "content-type": "Application/json"
        },
        body: JSON.stringify(user)
    });
}

const login = async (user)=>{
    return await fetch(`${BASE_URL}/api/auth/login`,{
        method: "POST",
        headers:{
            "content-type": "Application/json"
        },
        credentials: "include",
        body: JSON.stringify(user)
    });
}

export default {register, login};