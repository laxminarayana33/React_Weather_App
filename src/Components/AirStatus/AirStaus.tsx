import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './AirStatus.css';
import { faDroplet, faSun, faTemperatureEmpty, faWind } from '@fortawesome/free-solid-svg-icons';

function AirStatus({weather}:any){
    
    return (
        <>
            <div className="air_status_card">
                <div className="air_status_title">
                    <span>Air Conditions</span>
                    <button className="btn btn-primary">see more</button>
                </div>
                <div className="air_status">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="real_temp">
                                <span><FontAwesomeIcon icon={faTemperatureEmpty}  className="icon" /></span>
                                <span className="title"> Real Feel </span>
                                <span className='sub_title'> {weather?.current?.temp_c}&deg;C</span>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="wind_status">
                                <span><FontAwesomeIcon icon={faWind}  className="icon" /></span>
                                <span className="title">Wind</span>
                                <span className='sub_title'>{weather?.current?.wind_kph} km/h</span>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="chance_raine">
                                <span><FontAwesomeIcon icon={faDroplet}  className="icon" /></span>
                                <span className="title"> Chance of rain</span>
                                <span className='sub_title'>{weather?.current?.cloud} %</span>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="uv_index">
                                <span><FontAwesomeIcon icon={faSun}  className="icon" /></span>
                                <span className="title">UV Index</span>
                                <span className="sub_title"> {weather?.current?.uv}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
export default AirStatus;