import axios from "axios";


// create axios instance
const API = axios.create({
 baseURL: import.meta.env.VITE_API_URL
});



/*
ATTACH TOKEN TO EVERY REQUEST
this runs automatically before each request
*/
API.interceptors.request.use(

  (config) => {

    const token =
      localStorage.getItem("token");

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;

  },

  (error) => {
    return Promise.reject(error);
  }

);




/*
AUTH APIs
*/


// REGISTER
export async function registerUser(data) {

  try {

    const res = await API.post( "/auth/register", data );

    return res.data;

  }
  catch (error) {

    throw error.response?.data ||
      error.message;

  }

}



// LOGIN
export async function loginUser(data) {

  try {

    const res = await API.post("/auth/login", data );

    return res.data;

  }
  catch (error) {

    throw error.response?.data ||
      error.message;

  }

}




/*
BIODATA APIs
*/


// CREATE BIODATA
export async function createBiodata(data) {

  try {

    const res = await API.post( "/biodata", data );

    return res.data;

  }
  catch (error) {

    throw error.response?.data ||
      error.message;

  }

}



// GET ALL BIODATA
export async function getBiodata() {

  try {

    const res = await API.get( "/biodata");

    return res.data;

  }
  catch (error) {

    throw error.response?.data ||
      error.message;

  }

}



// UPDATE BIODATA
export async function updateBiodata(id, data) {

  try {

    const res =
      await API.put(
        `/biodata/${id}`,
        data
      );

    return res.data;

  }
  catch (error) {

    throw error.response?.data ||
      error.message;

  }

}



// DELETE BIODATA
export async function deleteBiodata(id) {

  try {

    const res =
      await API.delete(
        `/biodata/${id}`
      );

    return res.data;

  }
  catch (error) {

    throw error.response?.data ||
      error.message;

  }

}



export default API;