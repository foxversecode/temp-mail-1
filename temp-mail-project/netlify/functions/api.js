// Սա Netlify Function է
// Նրա միակ նպատակն է ստանալ հարցումը, փոխանցել այն 1secmail-ին
// և վերադարձնել պատասխանը։
export async function handler(event, context) {
  
  // Հասցեն, որին մենք ենք դիմելու սերվերի կողմից
  const API_TARGET_URL = 'https://www.1secmail.com/api/v1/';
  
  // Վերցնում ենք բոլոր պարամետրերը, որոնք մեր index.html-ն ուղարկել է
  const queryString = event.rawQuery;

  try {
    // Կատարում ենք իրական հարցումը 1secmail-ին
    const response = await fetch(`${API_TARGET_URL}?${queryString}`);
    
    if (!response.ok) {
      return { statusCode: response.status, body: response.statusText };
    }
    
    // Ստանում ենք պատասխանը
    const data = await response.json();
    
    // Եվ ուղարկում ենք այն մեր index.html-ին
    return {
      statusCode: 200,
      headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*", // Ավելացնում ենք այս թույլտվությունը
      },
      body: JSON.stringify(data),
    };

  } catch (error) {
    // Սխալի դեպքում պատասխանում ենք սխալով
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch from API' }),
    };
  }
}