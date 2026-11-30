import axios from "axios";

// export const BASE_URL = "https://natours-api-jjft.onrender.com/api/v1";

// export const BASE_URL = "https://natours-api-xi.vercel.app/api/v1";
export const BASE_URL = "http://127.0.0.1:5000/api/v1";

export async function signup({ name, email, password, passwordConfirm }) {
  const res = await fetch(`${BASE_URL}/users/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ name, email, password, passwordConfirm }),
  });

  return res.json();
}

export async function loginUser({ email, password }) {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  return res.json();
}

export async function getLoggedinUser() {
  const res = await fetch(`${BASE_URL}/users/is-loggedin`, {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  const data = await res.json();

  return data.data.user;
}

export async function logout() {
  const res = await fetch(`${BASE_URL}/users/logout`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  return await res.json();
}

export async function updatePassword({
  password,
  newPassword,
  passwordConfirm,
}) {
  const res = await fetch(`${BASE_URL}/users/update-password`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ password, newPassword, passwordConfirm }),
  });

  return res.json();
}

export async function updateUser({ formData }) {
  const { data } = await axios.patch(
    `${BASE_URL}/users/update-me`,

    formData,

    {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return data;
}

export async function getTours() {
  const { data } = await axios.get(`${BASE_URL}/tours`);

  return data;
}

export async function getTourBySlug(slugValue) {
  const { data } = await axios.get(`${BASE_URL}/tours?slug=${slugValue}`);

  return data;
}

export async function getTourReviews({ id }) {
  const { data } = await axios.get(`${BASE_URL}/tours/${id}/reviews`);

  return data;
}

export async function getMyBooking() {
  const res = await fetch(`${BASE_URL}/booking/my-bookings`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  return res.json();
}
