export const linkSaver = async (data) => {
  const response = await fetch("http://localhost:3000/api/link", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const links = await response.json();
  return mapServerLinksToLocalLinks(links);
};

export const getLinksFromServer = async () => {
  const response = await fetch("http://localhost:3000/api/link", {
    credentials: "include",
  });
  const links = await response.json();
  return links.map(mapServerLinksToLocalLinks);
};

export const getUserDataFromServer = async () => {
  const response = await fetch("http://localhost:3000/auth/getData", {
    credentials: "include",
  });
  return await response.json();
};

export const deleteFromServer = async (id) => {
  const response = await fetch(`http://localhost:3000/api/link/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const deletedLink = await response.json();
  return deletedLink._id;
};

export const editFromServer = async (id, editedData) => {
  const response = await fetch(`http://localhost:3000/api/link/${id}`, {
    method: "put",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(editedData),
  });
  return await response.json();
};

export const loginFromServer = async (LoginDeatils) => {
  const response = await fetch("http://localhost:3000/auth/login", {
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(LoginDeatils),
  });

  return await response.json();
};

export const authStatus = async () => {
  const response = await fetch("http://localhost:3000/auth/status", {
    credentials: "include",
  });
  return await response.json();
};

export const signupFromServer = async (data) => {
  const response = await fetch("http://localhost:3000/auth/signUp", {
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
};

export const logoutFromServer = async () => {
  const response = await fetch("http://localhost:3000/auth/logout", {
    method: "post",
    credentials: "include",
  });
  return await response.json();
};

const mapServerLinksToLocalLinks = (serverLinks) => {
  return {
    id: serverLinks._id,
    name: serverLinks.name,
    methodURL: serverLinks.methodURL,
    createdAt: serverLinks.createdAt,
    updatedAt: serverLinks.updatedAt,
  };
};
