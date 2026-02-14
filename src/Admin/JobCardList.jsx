import React, { useEffect, useState, useRef } from 'react';
import './JobCardsList.css'; // Import CSS for styling
import { Link } from 'react-router-dom';

import Box from "@mui/material/Box";
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useUser } from '../Context/UserProvider';
import { useReactToPrint } from "react-to-print";
import dayjs from 'dayjs';
import { format } from 'date-fns';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    useMediaQuery,
    useTheme,
    Slide,
    CircularProgress,
    Grid, Typography, Card, CardContent
} from '@mui/material';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';

import { useNavigate } from 'react-router-dom';



// Transition animation
const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});


const JobCardsList = ({ openJob }) => {
    const [jobCards, setJobCards] = useState([]);
    const [isModal, setIsModal] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [showBillModel, setShowBillModel] = useState(false);
    const [jobNo, setJobno] = useState('');
    const [List, setList] = useState([]);
    const [customerAllData, setCustomerAllData] = useState([]);
    const [isJobCard, setIsJobCard] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const [inTime, setInTime] = useState(null); // Initially set to null
    const [toTime, setToTime] = useState(null); // Initially set to null
    const [cusName, setCusName] = useState(''); // State for selected category
    const [jobNoo, setJobNoo] = useState(''); // State for selected mechanic
    const [isEdit, setIsEdit] = useState(false); // State for selected mechanic
    const [recieved, setReceived] = useState({ rec: 0, due: 0, date: new Date() }); // State for selected mechanic
    const [due, setDue] = useState(0); // State for selected mechanic
    const [recieptNo, setRecieptNo] = useState(0); // State for selected mechanic
    const [storeLIst, setStorelist] = useState([]); // State for selected mechanic
    const [isDue, setIsDue] = useState(false); // State for selected mechanic
    const navigate = useNavigate();

    const inTimeFun = (timeDate, noTime) => {
        const date = new Date(timeDate);

        // Convert to local time (from UTC)
        const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: true };
        const timeString = date.toLocaleTimeString('en-US', optionsTime);

        // Extract date as "02 Sep 2024"
        const optionsDate = { day: '2-digit', month: 'short', year: 'numeric' };
        const dateString = date.toLocaleDateString('en-GB', optionsDate);
        if (noTime) {
            return `${dateString}`;
        }
        else {
            return `${timeString} ${dateString}`;

        }
        // Combine time and date
    }
    const { companyDetail } = useUser();
    const componentRef = useRef();

    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('lg'));
    useEffect(() => {
        // Retrieve and parse data from localStorage
        getJob();


    }, []);
    const getJob = async () => {
        try {
            setSpinner(true);
            const response = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList.json`);
            const res = await response.json();

            if (res && res.data) {
                setList(res.data.reverse()); // Set the list after processing the data
                setStorelist(res.data)
                console.log('res.data', res.data)



            }

        } catch (err) {
            console.error("Error fetching job list:", err); // Handle the error
        } finally {
            setSpinner(false); // Always turn off the spinner, whether successful or not
        }
    };

    // const seeMoreFun = (seemorePage, companyDetail) => {
    //     console.log('seemorePage', seemorePage)

    //     openJob(seemorePage, companyDetail)

    // }

    // const deleteJob = (jonNo, index) => {
    //     setJobno({ 'jn': jonNo, 'ind': index })
    //     setShowPopup(!showPopup)

    // }
    const deleteFun = async () => {
        const filterJobCard = jobCards.filter((item, ind) => {
            return jobNo.jn !== item.jobNo


        })
        localStorage.setItem('jobCardsData', JSON.stringify(filterJobCard));
        setShowPopup(false)
        getJob();
    }
    const handleClickOpen = () => {
        showPopup(true);
    };

    const handleClose = () => {
        setShowPopup(false);
    };

    const handleClose2 = () => {
        setShowBillModel(false);
        setIsEdit(false)
    };
    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',

    };

    const lineStyle = {
        flexGrow: 1,
        height: '0.5px', // Line thickness
        backgroundColor: 'lightgray',
        margin: '0 10px', // Space between the line and the text
    };

    const textStyle = {
        zIndex: 1, // Ensure text is above the lines
        fontSize: '13px', // Adjust font size as needed
        fontWeight: 'bold', // Optional: make the text bold
    };

    // Bill Model Fun

    const billModelFun = (item, indicate) => {
        indicate === "isBill" ? setIsJobCard(false) : setIsJobCard(true)

        item.map((item) => {
            item.data.map((parts) => {
                console.log(parts.qty)
            })
        })

        item.map((item) => {
            setJobno(item.jobNo)
            if (item.recieved) {
                item.recieved.map((item) => {
                    console.log('checkDue2', item.due)
                    setDue(item.due)
                })
            }
        })


        setCustomerAllData(item); // Update state with the clicked item

        item.map((item) => {
            setRecieptNo(item.jobNo)
        })

        setTimeout(() => {
            setShowBillModel(!showBillModel)
        }, 100);
    }


    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    const onRecChange = (event) => {

        customerAllData.forEach((dataItem) => {
            if (dataItem.recieved && dataItem.recieved.length > 0) {
                const firstReceivedEntry = dataItem.recieved[0]; // Get the first entry in the `recieved` array
                const newDue = firstReceivedEntry.due - Number(event.target.value || 0).toFixed(2); // Calculate the new due amount

                // Update states
                setDue(newDue);
                setReceived({
                    rec: event.target.value,
                    due: newDue,
                    date: new Date().toISOString(),
                });

                console.log('Updated Due:', newDue);
            }
        });


        // const dueAmount = due - Number(event.target.value || 0).toFixed(2)
        // console.log('dueeeeee',due)
        // setDue(dueAmt)




    }

    var filteredList = storeLIst.filter(item => {
        if (!item || !item.outTimeDate) {
            return false; // Skip null/undefined items or items without `outTimeDate`
        }

        const datee = dayjs(item.outTimeDate);

        const inTimeValid = inTime ? datee.isAfter(inTime) || datee.isSame(inTime, 'day') : true;
        const toTimeValid = toTime ? datee.isBefore(toTime) || datee.isSame(toTime, 'day') : true;
        const jobNum = jobNoo ? item.jobNo?.toLowerCase().includes(jobNoo.toLowerCase()) : true;
        const cName = cusName ? item.customerName?.toLowerCase().includes(cusName.toLowerCase()) : true;

        return inTimeValid && toTimeValid && jobNum && cName;
    });


    const filterDueItems = () => {
        setIsDue(true)
        const dueList = List.filter(item => item?.recieved?.[0]?.due > 0);
        setStorelist(dueList);
    };




    const applyGeneralFilters = () => {
        setIsDue(false)
        setStorelist(List)
    };


    const cellStyle = { fontWeight: 700, fontFamily: 'sans-serif', fontSize: '1.1rem' };
    const cellStyle2 = { fontWeight: 500, fontFamily: 'sans-serif', fontSize: '0.9rem', padding: 2 };

    const handleEdit = () => {
        setIsEdit(!isEdit)
    }


    const saveReciept = async () => {
        setShowBillModel(!showBillModel);
        setSpinner(!spinner);

        try {
            // Validate that `List` is an array
            if (!Array.isArray(List)) {
                throw new Error("List is not a valid array.");
            }

            const updatedJobs = List.map((job) => {
                if (!job || !job.jobNo) {
                    console.warn("Invalid job entry found:", job);
                    return job; // Skip invalid entries
                }

                console.log("job.jobNo:", job.jobNo);

                if (job.jobNo === jobNo) {
                    // Update the first index's `due` value and append a new entry
                    const updatedRecieved = job.recieved.map((rec, index) => {
                        if (index === 0) {
                            return { ...rec, due: recieved.due }; // Replace `due` in the first entry
                        }
                        return rec; // Keep others unchanged
                    });

                    return {
                        ...job,
                        recieved: [
                            ...updatedRecieved,
                            { date: new Date().toISOString(), due: 0, rec: recieved.rec }, // New entry
                        ],
                    };
                }
                return job; // Keep other jobs unchanged
            });

            // Simulate async behavior (e.g., API update or saving to the database)
            await handleSubmit(updatedJobs.reverse());

            console.log("Updated Jobs:", updatedJobs);
        } catch (error) {
            console.error("Error updating jobs:", error);
        }
    };




    const handleSubmit = async (updatedJobs) => {




        try {




            // Step 3: Store the updated data back under the same key
            await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList/data.json`,
                {
                    method: "PUT",  // Use PUT to overwrite the data
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedJobs)  // Save the updated array
                });

            if (true) {
                setShowBillModel(!showBillModel)
                setReceived({
                    rec: 0,
                    due: 0,
                    date: new Date().toISOString(),
                });
                getJob();
                setIsEdit(false)
                setSpinner(false)


            } else {
                alert('Job Card Not Submitted');
            }
        } catch (error) {

            alert('Job Card Submission Failed');
        }
    };


    return (
        <div style={{ backgroundColor: "#f0f8ff", padding: 8 }} className="job-cards-container">


            <Dialog
                fullScreen={fullScreen}
                open={showBillModel}
                onClose={handleClose2}
                TransitionComponent={Transition}
                fullWidth={true}          // Make the dialog full width
                maxWidth="lg"
            // Maximum width set to "md" (medium)
            >
                <DialogContent ref={componentRef}
                >
                    {isJobCard ? <div>
                        {customerAllData.map((item, index) => (
                            <Box sx={{}}>
                                <Grid container spacing={1} justifyContent="center">

                                    {/* Title Section */}
                                    <Grid item xs={12}>
                                        <Typography variant="h4" align="center" gutterBottom sx={{
                                            fontWeight: 700, fontFamily: 'sans-serif', fontSize: '2rem'
                                        }}>
                                            Job Card
                                        </Typography>
                                    </Grid>

                                    {/* Time Information */}

                                    <Grid item style={{ display: 'flex', justifyContent: "space-between" }} xs={12}>
                                        <div style={{ marginTop: "2%" }}>

                                            <Typography variant="h6" gutterBottom sx={{ color: 'black', fontWeight: 'bold', fontSize: 18 }}>
                                                Job Card No: {item.jobNo}
                                            </Typography>

                                            <Typography variant="h6" gutterBottom style={{ ...cellStyle2 }} >
                                                In Time&Date: {inTimeFun(item.inTimeDate)}
                                            </Typography>
                                            <Typography variant="h6" gutterBottom style={{ ...cellStyle2 }} >
                                                Out Time&Date: {inTimeFun(item.outTimeDate)}
                                            </Typography>
                                        </div>
                                        <div >
                                            <div style={{ marginLeft: "auto" }}>

                                                <span style={{ ...cellStyle2, fontSize: '0.8rem' }} >
                                                    Parts Amount : {item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0)}
                                                </span><br />
                                                <span style={{ ...cellStyle2, fontSize: '0.8rem' }} >
                                                    Work Amount : {item.mechanics.reduce((total, row) => total + (row.price || 0), 0)}
                                                </span>
                                                <p style={{ ...cellStyle2 }}>
                                                    Total Amount: {`${item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0) +
                                                        item.mechanics.reduce((total, row) => total + (row.price || 0), 0)}`}₹
                                                </p>
                                                <span style={{ fontWeight: "bold", fontSize: 12, color: "green" }} >
                                                    Discount : {item.discount}%
                                                </span>
                                                <p style={{ ...cellStyle2, borderTop: '1px solid gray' }} >
                                                    Final Amount: {(
                                                        (item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0) +
                                                            item.mechanics.reduce((total, row) => total + (row.price || 0), 0))
                                                        * (1 - item.discount / 100)
                                                    ).toFixed(2).replace(/\.00$/, '')} ₹
                                                </p>


                                            </div>
                                        </div>

                                    </Grid>

                                    {/* Customer Details */}
                                    <Grid item xs={5}>
                                        <Card sx={{
                                            background: 'linear-gradient(120deg, #66d9ff 50%, #ccf2ff 100%)',
                                            boxShadow: 2
                                        }}>
                                            <CardContent>
                                                <Typography variant="h5" sx={{ mb: 2, fontWeight: 500, fontFamily: 'sans-serif', fontSize: '1rem' }}>
                                                    Customer Details
                                                </Typography>
                                                <Typography variant="body1" sx={{ mb: 1 }}>
                                                    <strong style={cellStyle2}>Name: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{item.customerName}</strong>
                                                </Typography>
                                                <Typography variant="body1" sx={{ mb: 1 }}>
                                                    <strong style={cellStyle2}>Mobile: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{item.custMobileNumber}</strong>
                                                </Typography>
                                                <Typography variant="body1" noWrap>
                                                    <strong style={cellStyle2}>Address: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{item.custAddress}</strong>
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Vehicle Details */}
                                    <Grid item xs={7}>
                                        <Card sx={{
                                            background: 'linear-gradient(120deg, #66d9ff 0%, #ccf2ff 100%)',
                                            boxShadow: 2
                                        }}>
                                            <CardContent>
                                                <Grid container spacing={2}>
                                                    <Grid item xs={6}>
                                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 500, fontFamily: 'sans-serif', fontSize: '1rem' }}>
                                                            Vehicle Info
                                                        </Typography>
                                                        {item.data.map((vehicle, index) => (
                                                            <div key={index}>
                                                                <Typography variant="body1">
                                                                    <strong style={cellStyle2}>Manufacturer: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{vehicle.selectedManufacturer}</strong>
                                                                </Typography>
                                                                <Typography variant="body1">
                                                                    <strong style={cellStyle2}>Model: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{vehicle.selectedModel}</strong>
                                                                </Typography>
                                                                <Typography variant="body1">
                                                                    <strong style={cellStyle2}>Model Year: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{vehicle.modelYear}</strong>
                                                                </Typography>
                                                            </div>
                                                        ))}
                                                    </Grid>
                                                    <Grid item xs={6}>
                                                        {item.data.map((vehicle, index) => (
                                                            <div key={index}>
                                                                <Typography variant="body1">
                                                                    <strong style={cellStyle2}>Engine No: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{vehicle.engineNo}</strong>
                                                                </Typography>
                                                                <Typography variant="body1">
                                                                    <strong style={cellStyle2}>Chassis No: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{vehicle.chassisNo}</strong>
                                                                </Typography>
                                                                <Typography variant="body1">
                                                                    <strong style={cellStyle2}>Vehicle No: </strong><strong style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{vehicle.vehicleNumber}</strong>
                                                                </Typography>
                                                            </div>
                                                        ))}
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Mechanics Work */}
                                    <Grid item xs={5.5}>
                                        <Card sx={{
                                            background: 'linear-gradient(120deg, #66d9ff 0%, #ccf2ff 100%)',
                                            boxShadow: 2
                                        }}>
                                            <CardContent>
                                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500, fontFamily: 'sans-serif', fontSize: '1rem' }}>
                                                    Work Details
                                                </Typography>
                                                <TableContainer>
                                                    {item.mechanics.length > 0 && item.mechanics.some(mac => mac.price > 0) ? (
                                                        <Table>
                                                            <TableHead>
                                                                <TableRow >
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Mechanic</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem', paddingLeft: "1%" }}>Work</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Charges</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {item.mechanics.map((mechanic) => (
                                                                    <TableRow sx={{ height: 35 }} key={mechanic.id}>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{mechanic.mechanic}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{mechanic.work}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{mechanic.price}₹</TableCell>
                                                                    </TableRow>
                                                                ))}
                                                                <TableRow>
                                                                    <TableCell colSpan={3} align="right" style={{ ...cellStyle2, backgroundColor: '#e0f7fa', height: 35 }} >
                                                                        Total Charges: {item.mechanics.reduce((total, row) => total + (row.price || 0), 0)}₹
                                                                    </TableCell>
                                                                </TableRow>
                                                            </TableBody>
                                                        </Table>
                                                    ) : (
                                                        <Typography align="center" sx={{ mt: 2 }}>No mechanic work data available</Typography>
                                                    )}
                                                </TableContainer>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Parts Used */}
                                    <Grid item xs={6.5}>
                                        <Card sx={{
                                            background: 'linear-gradient(120deg, #66d9ff 0%, #ccf2ff 100%)',
                                            boxShadow: 2
                                        }}>
                                            <CardContent>
                                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500, fontFamily: 'sans-serif', fontSize: '1rem' }}>
                                                    Parts Used
                                                </Typography>
                                                <TableContainer>
                                                    {item.parts.length > 0 && item.parts.some(part => part.qty > 0) ? (
                                                        <Table>
                                                            <TableHead>
                                                                <TableRow>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Part Name</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Part Number</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>MRP</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Quantity</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Total</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {item.parts.map((part) => (
                                                                    <TableRow sx={{ height: 35 }} key={part.id}>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', }}>{part.desc !== '' ? part.desc : part.partNumber}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{part.partNumber}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{part.unit}₹</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "3%" }}>{part.qty}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{part.totalPrice}₹</TableCell>
                                                                    </TableRow>
                                                                ))}
                                                                <TableRow>
                                                                    <TableCell colSpan={5} align="right" style={{ ...cellStyle2, backgroundColor: '#e0f7fa', height: 35 }}>
                                                                        Total Price: {item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0)}₹
                                                                    </TableCell>
                                                                </TableRow>
                                                            </TableBody>
                                                        </Table>
                                                    ) : (
                                                        <Typography align="center" sx={{ mt: 2 }}>No parts data available</Typography>
                                                    )}
                                                </TableContainer>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                </Grid>

                            </Box>
                        ))}
                    </div> :


                        <div>
                            <p style={{ position: "absolute", top: 1, right: '2%', fontSize: 12, fontWeight: "600", color: "black", fontFamily: 'sans-serif', }}>Reciept No - {recieptNo.toString().slice(-6)}</p>

                            <div style={{
                                width: "100%", display: "flex", justifyContent: "space-between", backgroundColor: "lightgray"
                            }}>
                                <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                    <img
                                        src={companyDetail.image}
                                        style={{ height: 45, borderRadius: '8px', marginLeft: 2 }}
                                    />
                                    <div style={{ marginLeft: 5 }}>
                                        <strong style={{ ...cellStyle2, fontWeight: 600, display: 'inline-block', fontSize: '1.2rem' }}>{companyDetail ? companyDetail.workshopName : 'Loading...'}</strong>
                                        <span style={{ ...cellStyle2, display: 'block' }}>MULTI CAR WORKSHOP</span>
                                    </div>
                                </div>
                                <div style={{ display: "flex" }}>
                                    <ul style={{ listStyleType: "none", padding: 4 }}>
                                        <li style={cellStyle2}>Contact Number</li>
                                        <li style={cellStyle2}>Address</li>
                                    </ul>
                                    <ul style={{ listStyleType: "none", padding: 4 }}>
                                        <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{companyDetail.ownerNumber
                                        }</li>
                                        <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>{companyDetail.address}
                                        </li>
                                    </ul>
                                </div>


                            </div>
                            <div>
                                {customerAllData.map((item) => {
                                    return (
                                        <div>
                                            <div
                                                maxWidth="sm"
                                                style={{
                                                    padding: "10px",
                                                    display: "flex",
                                                    flexDirection: "row",
                                                    flexWrap: "wrap", // Allow wrapping
                                                    width: "100%",
                                                    overflow: "auto", // Allow scrolling
                                                    borderBottom: '1px solid black',
                                                }}
                                            >
                                                {/* Customer Detail */}
                                                <div style={{ flex: "1 1 150px" }}>
                                                    <h6 style={{ fontWeight: 500, fontFamily: 'sans-serif', fontSize: '1rem', marginLeft: "1%", color: "#ff8000" }}>Customer Detail</h6>

                                                    <div style={{ display: "flex", flex: "1 1 150px" }}>
                                                        <ul style={{ listStyleType: "none", padding: 4, width: "25%" }}>
                                                            <li style={cellStyle2}>Customer</li>
                                                            <li style={cellStyle2}>Mobile No.</li>
                                                            <li style={cellStyle2}>Address</li>
                                                        </ul>
                                                        <ul style={{ listStyleType: "none", padding: 4, width: "50%" }}>
                                                            <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '2%' }}>
                                                                {item.customerName}                         </li>
                                                            <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem' }}> {item.custMobileNumber} </li>
                                                            <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', padding: 3 }}> {item.custAddress} </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                {/* Vehicle Detail */}

                                                {item.data.map((Item) => (

                                                    <div style={{ flex: "1 1 150px" }}>
                                                        <h6 style={{ fontWeight: 500, fontFamily: 'sans-serif', fontSize: '1rem', marginLeft: "1%", color: "#ff8000" }}>Vehicle Detail</h6>
                                                        <div style={{ display: "flex", marginLeft: "auto", flex: 1, alignItems: "flex-start", flexWrap: "wrap", }}>

                                                            <div style={{ display: "flex", flex: "1 1 150px" }}>
                                                                <ul style={{ listStyleType: "none", padding: 4, width: "60%" }}>
                                                                    <li style={cellStyle2}>Veh Comp</li>
                                                                    <li style={cellStyle2}>Model</li>
                                                                    <li style={cellStyle2}>Vehi No</li>
                                                                </ul>
                                                                <ul style={{ listStyleType: "none", padding: 4, width: "60%" }}>
                                                                    <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '4%' }}>{Item.selectedManufacturer}</li>
                                                                    <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem' }}>{Item.selectedModel}</li>
                                                                    <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem' }}>{Item.vehicleNumber}</li>
                                                                </ul>
                                                            </div>
                                                            <div style={{ display: "flex", flex: "1 1 150px" }}>
                                                                <ul style={{ listStyleType: "none", padding: 4, width: "60%" }}>
                                                                    <li style={cellStyle2}>Chas No</li>
                                                                    <li style={cellStyle2}>Eng No</li>
                                                                    <li style={cellStyle2}>Odometer</li>
                                                                </ul>
                                                                <ul style={{ listStyleType: "none", padding: 4, width: "60%" }}>
                                                                    <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem', paddingTop: '4%' }}>
                                                                        {Item.chassisNo}
                                                                    </li>
                                                                    <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem' }}>{Item.engineNo}</li>
                                                                    <li style={{ ...cellStyle2, fontWeight: 300, fontSize: '0.8rem' }}>{Item.odoMeter}</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <TableContainer style={{
                                                display: "flex", justifyContent: "space-between", marginTop: "1%", borderBottom: '0.5px solid gray',
                                            }}>
                                                {item.parts.length > 0 && item.parts.some(part => part.qty > 0) ?
                                                    <Table style={{ width: "49.5%" }}>
                                                        <TableHead>
                                                            <TableRow style={{ backgroundColor: "#ffbf80" }}>
                                                                <TableCell style={{ ...cellStyle2, fontSize: '0.8rem', paddingLeft: "1%" }}>Part Name</TableCell>
                                                                <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>MRP</TableCell>
                                                                <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Quantity</TableCell>
                                                                <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Total Price</TableCell>
                                                            </TableRow>
                                                        </TableHead>
                                                        <TableBody>
                                                            {item.parts.map((part, index) => (
                                                                part.qty > 0 && (
                                                                    <TableRow key={index} style={{ borderRightWidth: 0.1, borderColor: "lightgray" }}>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "2%" }}>{part.desc !== '' ? part.desc : part.partNumber}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{part.unit}  ₹</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "2%" }}>{part.qty}</TableCell>
                                                                        <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "2%" }}>{part.totalPrice}</TableCell>
                                                                    </TableRow>
                                                                )
                                                            ))}
                                                        </TableBody>
                                                    </Table> : <img
                                                        src={require('../Image/billEmpty.png')}
                                                        alt="Car Workshop"
                                                        height={100}
                                                        style={{ marginLeft: "20%" }} />}

                                                {item.mechanics.length > 0 && item.mechanics.some(mac => mac.price > 0) ?


                                                    <Table style={{
                                                        width: "49.5%"
                                                    }}>

                                                        <TableHead>
                                                            <TableRow style={{ backgroundColor: "#ffbf80" }}>
                                                                <TableCell style={{ ...cellStyle2, fontSize: '0.8rem', paddingLeft: "1%" }}>Work</TableCell>
                                                                <TableCell style={{ ...cellStyle2, fontSize: '0.8rem' }}>Charges</TableCell>

                                                            </TableRow>
                                                        </TableHead>
                                                        <TableBody>
                                                            {item.mechanics.map((mechanic, index) => (
                                                                <TableRow style={{ borderLeftWidth: 0.1, borderColor: "lightgray", height: 35 }} key={index}>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "1%" }}>{mechanic.work}</TableCell>
                                                                    <TableCell style={{ ...cellStyle2, fontSize: '0.7rem', paddingLeft: "2%" }}>{mechanic.price}  ₹</TableCell>

                                                                </TableRow>
                                                            ))}
                                                            {/* <TableCell colSpan={5} align="right" style={{ backgroundColor: 'lightgray' }}>
        <h6 style={{ fontWeight: "bold" }} >
            Total Prize : {item.mechanics.reduce((total, row) => total + (row.price || 0), 0)}₹
        </h6>
    </TableCell> */}
                                                        </TableBody>
                                                    </Table> : <img
                                                        src={require('../Image/billEmpty.png')}
                                                        alt="Car Workshop"
                                                        height={100}
                                                        style={{ marginRight: "20%" }} />}


                                            </TableContainer>

                                            {item.remark  ?

                                                <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "8px" }}>
                                                    <p style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'sans-serif' ,margin:0 }}>
                                                        Remark:
                                                    </p>
                                                    <p style={{ fontSize: '0.9rem', fontWeight: '800', margin: 0 }}>
                                                        {item.remark || "-"}
                                                    </p>
                                                </div>
                                                : <p style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'sans-serif' }}>
                                                    {"No remarks available"}
                                                </p>
                                            }




                                            <Grid item style={{ display: 'flex', justifyContent: "space-between" }} xs={12}>
                                                <div style={{ marginLeft: "1%" }}>

                                                    <Typography variant="h6" gutterBottom style={{ ...cellStyle2, fontSize: '0.8rem', paddingLeft: "2%", marginTop: "15%", color: '#333', }}>
                                                        Date: {inTimeFun(new Date(), "noTime")}
                                                    </Typography>
                                                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 500, fontFamily: 'sans-serif', fontSize: '0.9rem', marginTop: '5%', paddingBottom: "20%", borderBottom: '1px solid gray', color: '#333', fontWeight: 'bold', }}>
                                                        Authorised Signature
                                                    </Typography>


                                                </div>
                                                <div>
                                                    <div style={{ marginLeft: "auto" }}>

                                                        <span style={{ ...cellStyle2, fontSize: '0.8rem' }}>
                                                            Parts Amount : {item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0)} ₹
                                                        </span><br />
                                                        <span style={{ ...cellStyle2, fontSize: '0.8rem' }}>
                                                            Work Amount : {item.mechanics.reduce((total, row) => total + (row.price || 0), 0)} ₹
                                                        </span>
                                                        <p style={{ ...cellStyle2, borderTop: '1px solid gray' }}>
                                                            Total Amount: {`${item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0) +
                                                                item.mechanics.reduce((total, row) => total + (row.price || 0), 0)}`}₹
                                                        </p>


                                                        {/* {item.recieved && item.recieved[0]?.rec > 0 ? item.recieved.map((item) => <p style={{ ...cellStyle2 }}>
                    Recieved Amount: {item.rec || 0}
                </p>) : null} */}


                                                        {item.discount !== 0 ?
                                                            <span style={{ fontWeight: "bold", fontSize: 12, color: "green" }}>
                                                                Discount : {item.discount}₹
                                                            </span> : null}
                                                        <br />



                                                        {item.recieved ? item.recieved.map((item) =>

                                                            <div style={{ display: "flex", flexDirection: "column" }}>
                                                                <div>
                                                                    {item.rec > 0 ?
                                                                        <span style={{ ...cellStyle2, color: "green", fontSize: 12.5 }}>
                                                                            {format(new Date(item.date), "dd MMM yyyy")} Recieved : {item.rec || 0} ₹
                                                                        </span> : null}

                                                                </div>
                                                                {item.due > 0 ?
                                                                    <span style={{ ...cellStyle2, color: "red", fontSize: 12.5 }}>
                                                                        Due Amount: {(Number(item.due) || 0).toFixed(2).replace(/\.00$/, '')} ₹
                                                                    </span> : null}






                                                            </div>

                                                        ) : null}
                                                        {/* <p style={{ ...cellStyle2, color: item.recieved && item.recieved[0]?.rec > 0 ? "red" : 'black' }}>
                                                            {item.recieved && item.recieved[0]?.rec > 0 ?
                                                                " Due Amount" : 'Final Amount'}:        {(
                                                                    (item.parts.reduce((total, row) => total + (row.totalPrice || 0), 0) +
                                                                        item.mechanics.reduce((total, row) => total + (row.price || 0), 0)) +
                                                                    (0 - (item.discount || 0)) +
                                                                    (0 - (item.recieved?.[0]?.rec || 0) - Number(recieved.rec || 0))
                                                                ).toFixed(2).replace(/\.00$/, '')} ₹

                                                        </p> */}
                                                        {isEdit ?
                                                            <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'flex-end' }}>
                                                                <strong className="textLabel" style={{ ...cellStyle2 }}>Recieved</strong>
                                                                <TextField
                                                                    value={recieved.rec}
                                                                    placeholder='₹'
                                                                    onChange={(event) => onRecChange(event)}


                                                                    size="small"
                                                                    style={{ width: '60px' }} // Use fixed width instead of percentage
                                                                    margin="dense"
                                                                    className="custom-text-field"
                                                                    InputProps={{
                                                                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                                                                    }} />

                                                                <button style={{ backgroundColor: '#ffbf80', borderRadius: 5, margin: 2, top: 5, fontWeight: 'bold' }} onClick={() => recieved.rec > 0 ? saveReciept() : alert("Please Enter Recieved Amount")}>Save</button>
                                                            </div> : null}

                                                    </div>
                                                </div>

                                            </Grid>


                                        </div>
                                    );
                                })}

                            </div>
                            <div style={containerStyle}>
                                <div style={lineStyle}></div>
                                <span style={textStyle}>Thanks ,your satisfaction is our priority. </span>
                                <div style={lineStyle}></div>
                            </div>
                        </div>}


                </DialogContent >
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    {/* Edit Job Button */}
                    {/* <Link onClick={() => seeMoreFun('Job Card', customerAllData)} style={{ marginRight: "5%" }}><strong style={{ fontSize: 13 }}>{isJobCard ? '' : 'Edit'}</strong></Link> */}
                    <Link onClick={handleEdit} style={{ marginRight: "5%" }}><strong style={{ fontSize: 13 }}>{isJobCard ? '' : 'Edit Reciept'}</strong></Link>
                    <Link onClick={() => handlePrint()} style={{ marginRight: "2%" }}><strong style={{ fontSize: 13 }}>{isJobCard ? 'Print Job Card' : 'Print Reciept'}</strong></Link>
                </div>

            </Dialog >

            <Dialog
                fullScreen={fullScreen}
                open={showPopup}
                onClose={handleClose}

            >
                <DialogTitle id="responsive-dialog-title">
                    {`Are you sure to delete ${jobNo.jn} jobcard`}
                </DialogTitle>


                <DialogActions>
                    <Button autoFocus onClick={deleteFun}>
                        Yes
                    </Button>
                    <Button onClick={handleClose} autoFocus>
                        No
                    </Button>
                </DialogActions>
            </Dialog>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <h1 style={{ ...cellStyle, fontSize: "1.7rem" }} >Job Card & Reciept</h1>
                    <div style={{ display: "flex" }}>
                        {isDue ? <h1 onClick={applyGeneralFilters} style={{ ...cellStyle, fontSize: "1rem", marginRight: "15%", backgroundColor: "black", color: "white", borderRadius: 40, alignSelf: "center", padding: 5 }} >All </h1> :

                            <h1 onClick={filterDueItems} style={{ ...cellStyle, color: "black", fontSize: "0.9rem", backgroundColor: "#ffad33", borderRadius: 40, alignSelf: "center", padding: 5 }} >Due Amount</h1>}

                    </div>

                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <TextField
                        value={cusName}
                        style={{ width: "49%" }}
                        onChange={(e) => setCusName(e.target.value)}
                        fullWidth
                        placeholder='Search Customer Name'
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        InputProps={{
                            style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                    />
                    <TextField
                        value={jobNoo}
                        onChange={(e) => setJobNoo(e.target.value)}
                        fullWidth
                        style={{ width: "49%" }}
                        InputProps={{
                            style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                        size="small"
                        placeholder='Search Job or Reciept'
                        margin="dense"
                        className="custom-text-field"
                    />
                </div>
                <div style={{ display: "flex", marginBottom: '20px', marginLeft: "auto", alignItems: "flex-end", justifyContent: "space-between" }}>
                    <div >
                        <DateTimePicker
                            label="From Date"
                            value={inTime}
                            onChange={(newValue) => setInTime(newValue)}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    sx={{
                                        width: '250px',   // Width remains the same
                                        height: '30px',   // Reduced height
                                        '& .MuiInputBase-root': {
                                            height: '100%',  // Ensure the input adjusts to the reduced height
                                            minHeight: '30px',  // Minimum height of the input
                                        },
                                        '& .MuiInputBase-input': {
                                            padding: '4px 8px',  // Adjust padding for smaller height
                                        },
                                    }}
                                />
                            )}
                        />


                    </div>
                    <DateTimePicker
                        label="To Date"
                        value={toTime}
                        onChange={(newValue) => setToTime(newValue)}
                        renderInput={(params) => <TextField {...params} />}
                    />
                </div>


            </LocalizationProvider>
            {spinner ? <div style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Box sx={{ display: "flex", justifyContent: "center", marginTop: "13%" }}>
                    <CircularProgress size={40} />
                </Box>
            </div>

                :
                <div style={{ backgroundColor: "white", maxHeight: '420px', overflowY: 'auto', display: 'block' }}>
                    {filteredList.length > 0 ? (
                        <table className="job-cards-table">
                            <thead>
                                <tr>
                                    <th style={cellStyle}>No</th>
                                    <th style={cellStyle}>Job Number</th>
                                    <th style={cellStyle}>Customer</th>
                                    <th style={cellStyle}>Mobile Number</th>
                                    <th style={cellStyle}>Address</th>
                                    <th style={cellStyle}>Job Card</th>
                                    <th style={cellStyle}>Due</th>
                                    <th style={cellStyle}>Rec No</th>
                                    <th style={cellStyle}>Receipt</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredList.map((item, index) => (
                                    <React.Fragment key={index}>
                                        <tr style={{ backgroundColor: item.recieved?.[0]?.due > 0 ? "#ffad33" : null }}>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                {filteredList.length - index}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                {item.jobNo || 'Job No not yet'}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                {item.customerName || 'Name not yet'}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                {item.custMobileNumber || 'Number not yet'}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                {item.custAddress || 'Address not yet'}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                <Link onClick={() => billModelFun([item], "isJob")}>Open</Link>
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500, color: "black" }}>
                                                {item.recieved?.[0]?.due > 0 ? item.recieved?.[0]?.due : null || null}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500, color: "black" }}>
                                                {item.jobNo?.toString().slice(-6) || 'Rec No not yet'}
                                            </td>
                                            <td style={{ ...cellStyle, fontSize: "1rem", fontWeight: 500 }}>
                                                <Link onClick={() => billModelFun([item], "isBill")}>Open</Link>
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                ))}
                            </tbody>

                        </table>
                    ) : (
                        <div style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                            <Box sx={{ display: "flex", justifyContent: "center", marginTop: "13%", alignItems: "center" }}>
                                <h3>No Job Card & Receipt Found</h3>
                            </Box>
                        </div>
                    )}
                </div>
            }




        </div >
    );
};

export default JobCardsList;
