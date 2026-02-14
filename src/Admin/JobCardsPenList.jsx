import React, { useEffect, useState } from 'react';
import './JobCardsList.css'; // Import CSS for styling
import { Link } from 'react-router-dom';
import Deletebutton from '@mui/icons-material/DeleteOutlineOutlined';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Box from "@mui/material/Box";
import { useUser } from '../Context/UserProvider';

const JobCardsPenList = () => {
    const [jobCards, setJobCards] = useState([]);
    const [isModal, setIsModal] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [jobNo, setJobno] = useState('');
    const theme = useTheme();
    const { companyDetail } = useUser();

    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    useEffect(() => {
        // Retrieve and parse data from localStorage
        getJob();


    }, []);
    function getJob() {
        const data = JSON.parse(localStorage.getItem(`${companyDetail.workshopName}jobCardsData`))
        console.log('ddddata', data)
        if(data !== null){
            setJobCards(data.reverse());

        }
    
    }

    const deleteJob = (jonNo, index) => {
        setJobno({ 'jn': jonNo, 'ind': index })
        setShowPopup(!showPopup)

    }
    const deleteFun = async () => {
        const filterJobCard = jobCards.filter((item, ind) => {
            return jobNo.jn !== item.jobNo
       

        })
        localStorage.setItem(`${companyDetail.workshopName}jobCardsData`, JSON.stringify(filterJobCard));
        setShowPopup(false)
        getJob();
    }
    const handleClickOpen = () => {
        showPopup(true);
    };

    const handleClose = () => {
        setShowPopup(false);
    };
    const cellStyle = { fontWeight: 700, fontFamily: 'sans-serif', fontSize: '1.1rem' };


    return (
        <div className="job-cards-container">

            <Dialog
                fullScreen={fullScreen}
                open={showPopup}
                onClose={handleClose}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogTitle style={cellStyle} id="responsive-dialog-title">
                    {`Are you sure to delete ${jobNo.jn} jobcard`}
                </DialogTitle>
                <DialogContent>

                </DialogContent>
                <DialogActions>
                    <Button style={cellStyle} autoFocus onClick={deleteFun}>
                        Yes
                    </Button>
                    <Button style={cellStyle} onClick={handleClose} autoFocus>
                        No
                    </Button>
                </DialogActions>
            </Dialog>
            <h1  style={{ ...cellStyle, fontSize: "1.7rem" }}>Pending Jobcards</h1>
            {jobCards.length > 0 ? (
                <table className="job-cards-table">
                    <thead>
                        <tr>
                            <th style={cellStyle} >Job Number</th>
                            <th style={cellStyle}>Customer</th>
                            <th style={cellStyle}>Mobile Number</th>
                            <th style={cellStyle}>Address</th>
                            <th style={cellStyle}>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobCards.filter(card => card !== null && card !== undefined).map((card, index) => (
                            <React.Fragment key={index}>
                                <tr>
                                    <td style={{ ...cellStyle, fontSize: '0.9rem',fontWeight:600 }}>{card.jobNo || 'Name not yet'}</td>
                                    <td style={{ ...cellStyle, fontSize: '0.9rem' ,fontWeight:600  }}>{card.customerName || 'Name not yet'}</td>
                                    <td style={{ ...cellStyle, fontSize: '0.9rem' ,fontWeight:600  }}>{card.custMobileNumber || 'Number not yet'}</td>
                                    <td style={{ ...cellStyle, fontSize: '0.9rem' ,fontWeight:600  }}>{card.custAddress || 'Address not yet'}</td>
                                    <td style={{ ...cellStyle, fontSize: '0.9rem' ,fontWeight:600  }}><Link onClick={() => deleteJob(card.jobNo, index)}><Deletebutton style={{color:"tomato"}} /></Link></td>
                                </tr>
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Box sx={{ display: "flex", justifyContent: "center", marginTop: "13%",alignItems:"center" }}>
                  <h3 >No Pending Job</h3>
                </Box>
              </div>
            )}
        </div>
    );
};

export default JobCardsPenList;
