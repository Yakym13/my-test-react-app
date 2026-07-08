const API_URL = "http://localhost:3013";

export async function register(user: {
  age: number;
  name: string;
  email: string;
  password: string;
}) {
  console.log("Register user DATA:===>", user);
  // const userDefault = {
  //   name: 'Volodymyr',
  //   email: 'volodymyr@gmail.com',
  //   age: 37,
  //   password: '123456',
  // };

  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
    // body: JSON.stringify(userDefault)
  });

  console.log("Register response:===>", response);

  return response.json();
}

export async function login(user: { email: string; password: string }) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  console.log("Login response:===>", response);

  return response.json();
}
