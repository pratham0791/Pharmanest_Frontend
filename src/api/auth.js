let API_URL = "https://pharmanest.onrender.com";

export async function register(credentials) {
    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }
    return await response.json();
}

export async function login(credentials) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    if (!response.ok) {
        throw new Error("Login failed");
    }

    const data = await response.json();

    // store token + role in localStorage for later use
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    // 🔹 Redirect user based on role
    if (data.role === "admin") {
        window.location.href = "/admin";  // Admin dashboard route
    } else {
        window.location.href = "/";  // Normal user page
    }

    return data;
}
