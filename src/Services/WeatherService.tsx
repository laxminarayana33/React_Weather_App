import axios from "axios";

const API_BASE_URL = 'https://api.weatherapi.com/v1/current.json';
const API_KEY = 'c2f5fb4a815a4d5999b220359251712';

export const getWeatherByCity = async(city:any) =>{
  try{
    const res = await axios.get(API_BASE_URL, {
        params:{
            key:API_KEY,
            q:city,
            aqi:'no'
        },
    });
    return res.data;
  }
  catch(error){
    console.error('Error in fetching data', error);
    throw error;
  }
};

export const getSingleDayForecast = async(city:string) =>{
    try{
        const hoursRes = await axios.get('https://api.weatherapi.com/v1/forecast.json?', {
            params:{
                key:API_KEY,
                q:city,
                days: 1,
                aqi:'no',
                alerts:'no',
            },
        });
        return hoursRes.data;
    }
    catch(error){
        console.log('Error in fetching data', error);
    }
};

export const getWeeklyForecast = async( city:string) =>{
    try{
        const weekRes = await axios.get('https://api.weatherapi.com/v1/forecast.json?', {
            params:{
                key:API_KEY,
                q:city, 
                days:7,
                aqi:'no',
                alerts:'no',
            },
        });
        return weekRes;
    }
    catch(error){
        console.log('Error in fetching data', error);
    }
}
