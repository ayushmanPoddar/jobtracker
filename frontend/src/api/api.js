const API_BASE_URL = "http://localhost:8080";


// =====================================================
// Helper: handle API responses
// =====================================================

async function handleResponse(response) {

  // JWT expired / invalid
  if (response.status === 401) {

    localStorage.removeItem("token");

    // Only redirect if we are not already on login/register
    const currentPath = window.location.pathname;

    if (
      currentPath !== "/login" &&
      currentPath !== "/register"
    ) {
      window.location.href = "/login";
    }

    throw new Error("Your session has expired. Please login again.");
  }


  const text = await response.text();

  let data = {};

  if (text) {

    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }

  }


  if (!response.ok) {

    throw new Error(
      data.message ||
      data.error ||
      text ||
      `Request failed (${response.status})`
    );

  }


  return data;

}


// =====================================================
// Login
// =====================================================

export async function loginUser(email, password) {

  const response = await fetch(
    `${API_BASE_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );


  return handleResponse(response);

}


// =====================================================
// Register
// =====================================================

export async function registerUser(
  name,
  email,
  password
) {

  const response = await fetch(
    `${API_BASE_URL}/auth/register`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
        password,
      }),
    }
  );


  return handleResponse(response);

}


// =====================================================
// Get all applications
// =====================================================

export async function getApplications() {

  const token = localStorage.getItem("token");


  const response = await fetch(
    `${API_BASE_URL}/applications`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );


  return handleResponse(response);

}


// =====================================================
// Get single application
// =====================================================

export async function getApplication(id) {

  const token = localStorage.getItem("token");


  const response = await fetch(
    `${API_BASE_URL}/applications/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );


  return handleResponse(response);

}


// =====================================================
// Create application
// =====================================================

export async function createApplication(application) {

  const token = localStorage.getItem("token");


  const response = await fetch(
    `${API_BASE_URL}/applications`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(application),
    }
  );


  return handleResponse(response);

}


// =====================================================
// Update application
// =====================================================

export async function updateApplication(
  id,
  application
) {

  const token = localStorage.getItem("token");


  const response = await fetch(
    `${API_BASE_URL}/applications/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(application),
    }
  );


  return handleResponse(response);

}


// =====================================================
// Delete application
// =====================================================

export async function deleteApplication(id) {

  const token = localStorage.getItem("token");


  const response = await fetch(
    `${API_BASE_URL}/applications/${id}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );


  await handleResponse(response);

}
// AI ANALYSIS

export async function analyzeApplication(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_BASE_URL}/applications/${id}/analyze`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return handleResponse(response);
}
