// services/api.js

export const API_BASE_URL = "https://admin.toothpreservers.in"; // Update this with your API base URL
const token = "_9w1IYDl1wExbcEWiGGGSEQ-h-b7jSkB";
export const googleMapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.332709050449!2d78.36059267487018!3d17.443782701178637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f9a1bd78e9%3A0xf8cca68c2678ba4c!2sTooth%20Preservers%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1729345121248!5m2!1sen!2sin';
export const doctorsList = [
  { name: "Dr. S . Kalyani Prapurna", value: 1 },
  { name: "Dr. V. Vinay", value: 2 },
];
export const ASSET_URL = `${API_BASE_URL}/assets/`;
export const CLIENT_URL = `https://www.toothpreservers.in`;


async function fetchAPI(endpoint, method = "GET", body = null, headers = {}) {
  const requestOptions = {
    method: method,
    headers: {
      ...headers,
      "Content-Type": "application/json",
      Authorization: "Bearer " + token, // Update this with your authorization token
    },
    body: body ? JSON.stringify(body) : undefined,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, requestOptions);
    // if (!response.ok) {
    //   throw new Error(response.json());
    // }
    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    return error;
  }
}

export async function createEnquiry(data) {
  return await fetchAPI("/items/enquiries", "POST", data);
}
export async function createAppointment(data) {
  return await fetchAPI("/items/appointments", "POST", data);
}


export async function getblogbyid(id) {
  return await fetchAPI("/items/blogs/" + id);
}

export async function getcareerbyid(id) {
  return await fetchAPI("/items/careers/" + id);
}

export async function getCareers() {
  return await fetchAPI("/items/careers?sort=-date_created");
}

export async function createApplication(data) {
  return await fetchAPI("/items/applications", "POST", data);
}

export async function savefile(data) {
  const requestOptions = {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token, // Update this with your authorization token
    },
    body: data, // Pass the FormData directly as the body
  };

  try {
    const response = await fetch(`${API_BASE_URL}/files`, requestOptions);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

export async function createNewsletter(data) {
  return await fetchAPI("/items/newsletter", "POST", data);
}
export async function getMenu(type) {
  return await fetchAPI(`/items/${type}`);
}
// export async function getServiceDetails(type, id) {
//   return await fetchAPI(`/items/${type}/${id}`);
// }
export async function getServiceDetails(type, filter = "", limit = "") {
  let queryString = "?sort=-date_created";

  if (filter) {
    queryString += "&filter[slug_name][_eq]=" + filter;
  }

  if (limit) {
    queryString += "&limit=" + limit;
  }

  return await fetchAPI(`/items/${type}` + queryString);
}



export async function getblogs(filter = "", limit = "") {
  let queryString = "?sort=-date_created";

  if (filter) {
    queryString += "&filter[slug_name][_eq]=" + filter;
  }

  if (limit) {
    queryString += "&limit=" + limit;
  }

  return await fetchAPI("/items/blogs" + queryString);
}

export async function getDoctorInfo(id) {
  return await fetchAPI("/items/doctors/" + id);
}
export async function getDoctors() {
  return await fetchAPI("/items/doctors");
}
export async function getourtreatments(filter = "", limit = "",fields = "") {
  let queryString = "?sort=date_created";

  if (filter) {
    queryString += "&filter[slug_name][_eq]=" + filter;
  }

  if (limit) {
    queryString += "&limit=" + limit;
  }

  if (fields) {
    queryString += fields;
  }

  return await fetchAPI("/items/our_treatments" + queryString);
}

export async function getbeforeafter() {

  return await fetchAPI("/items/before_after");
}
export async function getcelebrityvisits() {

  return await fetchAPI("/items/celebrity_visits");
}
export async function getHealthVideos(filter = "", limit = "") {
  let queryString = "?sort=-date_created";

  if (filter) {
    queryString += "&filter[slug_name][_eq]=" + filter;
  }

  if (limit) {
    queryString += "&limit=" + limit;
  }

  return await fetchAPI("/items/healthtalks" + queryString);
}

export async function getBookedSlots(date) {
  return await fetchAPI(
    `/items/appointments?fields[]=date_time&filter[_and][0][date_time][_between][0]=${date}T09:30:00&filter[_and][0][date_time][_between][1]=${date}T17:00:00`
  );
}

// Add more functions for other API endpoints as needed
