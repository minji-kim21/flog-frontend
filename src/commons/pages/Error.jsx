import { useNavigate } from 'react-router-dom';
import errorfrog from '../../assets/errorLogo.png';
import "../css/Error.css";
import usePageService from '../service/pageService';

export default function Error() {

    const navigate = useNavigate();

    const handleHomeClick = () => {
        navigate('/'); // Navigate to the home page
    }

    const {goToBack} = usePageService();


    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col text-center" style={{ marginTop: '8rem' }}>
                        <img src={errorfrog} alt="Error Frog" className="img-fluid" style={{ maxWidth: '250px', height: 'auto' }} />
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col text-center">
                        <div className="d-flex justify-content-center align-items-center">
                            <i className="fa-solid fa-quote-left"
                                style={{
                                    fontSize: '1.21rem', color: '#143a0dff', marginRight: '0.5rem', position: 'relative',
                                    top: '-0.24rem'
                                }}></i>
                            <h2 className="m-0">흠... 문제가 생긴 것 같아요</h2>
                            <i className="fa-solid fa-quote-right"
                                style={{
                                    fontSize: '1.21rem', color: '#143a0dff', marginLeft: '0.5rem', position: 'relative',
                                    top: '-0.24rem'
                                }}></i>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#666' }}>
                            메인 페이지나 이전 페이지로 이동해 보세요.
                        </p>
                    </div>
                </div>
                <div className="row ">
                    <div className="col text-center">
                        <button onClick={handleHomeClick} className='home-button fw-bold'>메인 페이지</button>
                        <button className='back-button fw-bold' onClick={goToBack}>이전 페이지</button>
                    </div>
                </div>
            </div>

        </>
    )

}