import './DailyReport.css';


function DailyReport({dayReport}:any){
    const times = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];
    const hours = dayReport?.forecastday[0]?.hour;

    const filteredHours =  hours?.filter((h:any)=>{
          return times.includes(h.time.slice(-5));
    });

    const to12HourFormat = (time24: string) => {
     const [hour, minute] = time24.split(":").map(Number);
      const period = hour >= 12 ? "PM" : "AM";
     const hour12 = hour % 12 || 12;
     return `${hour12}:${minute.toString().padStart(2, "0")} ${period}`;
    };
    
    return(
        <>
           <div className="daily_report_card">
             <div className="daily_report_title">
                <span>Today's Forecast.</span>
             </div>
                <div className="daily_report">
                <div className="row">
                    {filteredHours && 
                          filteredHours.map((hrs:any, index:number)=>(
                    <div className="col-md-2" key={index}>
                        <span className='time'>{to12HourFormat(hrs.time.slice(-5))}</span>
                        <span className='weather_icon'> <img src={`https:${hrs?.condition?.icon}`} alt="icon image" className='hrs_icon' /> </span>
                        <span className='weather_temp'>{hrs?.temp_c}&deg;C</span>
                    </div>
                     ))
                      }
                </div>
             </div>
           </div>
        </>
    )
}
export default DailyReport;