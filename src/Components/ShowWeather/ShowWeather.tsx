import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './ShowWeather.css';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import { getWeatherByCity, getSingleDayForecast, getWeeklyForecast } from '../../Services/WeatherService';
import DailyReport from '../DailyReport/DailyReport';
import AirStatus from '../AirStatus/AirStaus';

function ShowWeather ({weeklyReport}:any){
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<any>(null);
    const [dayReport, setDayReport] = useState<any>(null);

    useEffect(()=>{
        fetchWeather('hyderabad');
        fetchHoursWeather('hyderabad');
        fetchWeekReport('hyderabad');
    }, []);

    const fetchWeather = async (city:string) =>{
        try{
            const data = await getWeatherByCity(city);
            setWeather(data);
            fetchHoursWeather(city);
            fetchWeekReport(city);
        }
        catch(err){
            console.log('failed to load the weather', err);
            alert('featching weather is failed');
        };
    };
    
    const fetchHoursWeather = async (city:string)=>{
         try{
            const hrsData = await getSingleDayForecast(city);
            setDayReport(hrsData.forecast);
        }catch(err){
            console.log('failed to load the weather', err);
            alert('featching weather is failed');
        }
    };
    
    const fetchWeekReport = async (city:string) =>{
        try {   
            const weekReport = await getWeeklyForecast(city);
            weeklyReport(weekReport?.data?.forecast?.forecastday);
        }
        catch(err){
            console.log('failed to load the weather', err);
            alert('featching weather is failed');
        }
    };


    return(
        <>
            <div className="show_weather_container">
                <div className="weather_search_section">
                    <div className="input-group">
                        <input type="text" value={city} onChange={(e)=>setCity(e.target.value)} className="formControl search_country" placeholder='search for cities' />
                        <button type="submit" onClick={()=>fetchWeather(city)} className='btn btn-secondary search_btn'><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
                    </div>
                </div>
                {weather && location && <div className="show_weather">
                  <div className="row">
                    <div className="col-md-6">
                     <div className="city_title">
                        <span>{weather?.location?.name}</span>
                    </div>
                    <div className="rain_forecast">
                        <span>rain chance is {weather?.current?.cloud} %</span>
                    </div>
                    <div className="show_temp">
                        <span className="temprature">{weather?.current?.temp_c}&deg;C</span>
                    </div>
                    </div>
                    <div className="col-md-6">
                     <div className="weather_icon">
                        <span><img src={`https:${weather?.current?.condition?.icon}`} alt="weather icon" className='' /></span>
                     </div>
                    </div>
                  </div>
                </div>  
                }
            </div>
              <DailyReport dayReport ={dayReport}/>
              <AirStatus weather={weather}/>
        </>
    )
}
export default ShowWeather;