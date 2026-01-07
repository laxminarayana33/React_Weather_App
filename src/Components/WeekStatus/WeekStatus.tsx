import './WeekStatus.css';

function WeekStatus ({weeklyForecastData}:any){

    console.log(weeklyForecastData);

    const getShortDay = (dateVal: string | number | Date)=>{
        const date = new Date(dateVal);
        return date.toLocaleDateString('en-us', {weekday:"short"});
    }

    return(
        <>
            <div className="week_status_card">
                <div className="week_list">
                    <div className="week_list_title">
                        <span>7 Day Forecast</span>
                    </div>
                    {weeklyForecastData?.map((data:any, index:number)=>(
                        <>
                          <div className="week_list_row row" key={index}>
                            <div className="col-md-4"> <span className="day">{getShortDay(data.date)}</span> </div>
                            <div className="col-md-4">  <span className="weather"> <img src={`https:${data.day.condition.icon}`} alt="weekly icon" /></span> </div>
                            <div className="col-md-4">   <span className="temp">{data.day.avgtemp_c}&deg;C</span></div>
                          </div>
                        </>
                    ))}
                    
                </div>
            </div>
        </>
    )
}
export default WeekStatus