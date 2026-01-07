import { useState } from 'react';
import './App.css';
import ShowWeather from './Components/ShowWeather/ShowWeather';
import SideMenu from './Components/SideMenu/SideMenu';
import WeekStatus from './Components/WeekStatus/WeekStatus';


function App(){

  const [weeklyForecastData, setWeeklyForecastData] = useState<any[]>([]);

  const getDataFromParanet = (data:any[]) =>{
    setWeeklyForecastData(data);
  };

  return (
    <>
      <div className='main_page'>
        <SideMenu />
        <ShowWeather weeklyReport = {getDataFromParanet}/>
        <WeekStatus weeklyForecastData = {weeklyForecastData} />
      </div>
    </>
  )
}
export default App