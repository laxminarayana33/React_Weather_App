import './SideMenu.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudSunRain, faCity, faMap, faSliders, faEarthAsia } from '@fortawesome/free-solid-svg-icons';

function SideMenu(){
    return (
        <>
        <div className="side_menu_container">
            <div className="side_menu_card">
                <div className="logo_section">
                    <span className="logo">
                    <FontAwesomeIcon className='logo_icon' icon={faEarthAsia} />
                    </span>
                </div>
                <ul className="menu_items">
                    <li className="menu_list_item"><FontAwesomeIcon className='menu_icons' icon={faCloudSunRain}/> <p>Weather</p></li>
                    <li className="menu_list_item"><FontAwesomeIcon className='menu_icons' icon={faCity} /> <p>Cities</p></li>
                    <li className="menu_list_item"><FontAwesomeIcon className='menu_icons' icon={faMap} /> <p>Maps</p></li>
                    <li className="menu_list_item"><FontAwesomeIcon className='menu_icons' icon={faSliders} /> <p>Settings</p></li>
                </ul>
            </div>
        </div>
        </>
    )
};

export default SideMenu