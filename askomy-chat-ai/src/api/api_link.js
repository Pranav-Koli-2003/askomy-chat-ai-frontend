import { getToken } from "./token";

const BASE_URL = "http://127.0.0.1:8000/api";

// Create Account
export async function create_account(data) {
  const response = await fetch(`${BASE_URL}/Create_account/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

// Login
export async function user_login(data) {
  const response = await fetch(`${BASE_URL}/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

// Verify User
export async function verify_user() {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/verify_user/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    
  });

     
  return await response.json();
}

// system_instruction update
export async function system_instruction_Update(data) {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/system_instruction/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

// system_instruction
export async function system_instruction() {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/system_instruction/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
  });
  return await response.json();
}

//  new chat title 
export async function new_chat_title() {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/new_chat/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
  });
  return await response.json();
}

//  new chat title 
export async function chat_title_update(data) {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/new_chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

//  new chat title 
export async function chat_title_delete(data) {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/new_chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}


//  chat history 
export async function AskOmy_chat_history(data) {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/AskOmy_chat_history/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

//  AskOmy
export async function AskOmy_Ai_chat(data) {
  const { access } = getToken(); // Get latest access token dynamically

  const response = await fetch(`${BASE_URL}/AskOmy_Ai/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}