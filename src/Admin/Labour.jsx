import React, { useEffect, useState, useRef } from 'react';
import './JobCardsList.css'; // Import CSS for styling
import { Link } from 'react-router-dom';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';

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
    Grid, Typography, Card, CardContent,
    Select,
    MenuItem
} from '@mui/material';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';

import { useNavigate } from 'react-router-dom';



// Transition animation
const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});


const Labour = ({ openJob }) => {
    const [jobCards, setJobCards] = useState([]);
    const [filteredList, setFilteredList] = useState([]); // filtered
const [totalLabourPrice, setTotalLabourPrice] = useState(0);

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
    const [mechanicsList, setMechanicsList] = useState([]);
    const [mechanic, setMechanic] = useState('Select Mechanic'); // State for selected mechanic

    const navigate = useNavigate();


    const fetchMechanics = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
            if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);
            const data = await res.json();
            console.log('Fetched mechanics:', data);
            setMechanicsList(data.reverse() || []);
        } catch (error) {
            console.error('Error fetching mechanics:', error.message);

        }
    };

    const { companyDetail } = useUser();
    const componentRef = useRef();

    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('lg'));
    useEffect(() => {
        // Retrieve and parse data from localStorage
        getJob();

        fetchMechanics()
    }, []);


    useEffect(() => {

        filterLabours();
    }, [mechanic, inTime, toTime, storeLIst]);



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

  


    const filterDueItems = () => {
        setIsDue(true)
        const dueList = List.filter(item => item?.recieved?.[0]?.due > 0);
        setStorelist(dueList);
    };




    const applyGeneralFilters = () => {
        setIsDue(false)
        setStorelist(List)
    };








  const filterLabours = () => {
  if (!mechanic || !inTime || !toTime) return;

  const cleanList = storeLIst.filter(Boolean);

  const fromDate = inTime.format("YYYY-MM-DD");
  const toDate = toTime.format("YYYY-MM-DD");

  // ✅ Flat Labour List
  const mechanicLabours = cleanList.flatMap((job) => {
    const jobDate = job.outTimeDate?.slice(0, 10);

    if (jobDate < fromDate || jobDate > toDate) return [];

    return job.mechanics.filter(
      (m) =>
        m.mechanic?.trim().toLowerCase() ===
        mechanic.trim().toLowerCase()
    );
  });

  // ✅ Total Price Sum
  const totalPrice = mechanicLabours.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  console.log("Flat List:", mechanicLabours);
  console.log("Total Price:", totalPrice);

  setFilteredList(mechanicLabours);
  setTotalLabourPrice(totalPrice);
};

    const handleMachenicLabour = (val) => {
        setMechanic(val);
    };










    // 



    return (
        <div style={{ backgroundColor: "#f0f8ff", padding: 2 }} className="job-cards-container">


       

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                }}
            >
                {/* ✅ Left Side Buttons */}
                <div style={{ display: "flex", gap: "10px" }}>
                    <button
                        onClick={() => navigate("/labour")}
                        style={{
                            backgroundColor: "#004d99",
                            color: "white",
                            padding: "10px 18px",
                            border: "none",
                            borderRadius: "10px",
                            cursor: "pointer",
                            fontSize: "0.9rem",
                            fontWeight: "600",
                        }}
                    >
                        Labour Collection
                    </button>

                    
                </div>
                <Select
                    value={mechanic}
                    onChange={(e) => {
                        const value = e.target.value;
                        setMechanic(value);              // ✅ update selected value
                        handleMachenicLabour(value);     // ✅ filter list
                    }}                    //   fullWidth
                    size="small"
                    displayEmpty
                    renderValue={(selected) => {
                        if (selected === "") {
                            return <em>Select Mechanic</em>;
                        }
                        return selected;
                    }}
                    sx={{fontWeight:'600'}}
                >
                    <MenuItem sx={{fontWeight:'600'}} value="">
                        <em>Select Mechanic</em>
                    </MenuItem>

                    {mechanicsList.map((mac, index) => (
                        <MenuItem key={index} sx={{fontWeight:'600'}} value={mac.name}>
                            {mac.name}
                        </MenuItem>
                    ))}
                </Select>



                {/* ✅ Right Side Date Pickers */}
                <div style={{ display: "flex", gap: "15px" }}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>

                        <DateTimePicker
                            label="From Date"
                            value={inTime}
                            onChange={(newValue) => setInTime(newValue)}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    sx={{
                                        width: "220px",
                                        "& .MuiInputBase-root": {
                                            height: "30px",
                                        },
                                    }}
                                />
                            )}
                        />

                        <DateTimePicker
                            label="To Date"
                            value={toTime}
                            onChange={(newValue) => setToTime(newValue)}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    sx={{
                                        width: "220px",
                                        "& .MuiInputBase-root": {
                                            height: "30px",
                                        },
                                    }}
                                />
                            )}
                        />
                    </LocalizationProvider>

                </div>

            </div>




{filteredList.length > 0 ? (
  <div
    style={{
      marginTop: "25px",
      padding: "25px",
      borderRadius: "12px",
      background: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
      width: "800px",
      marginLeft: "auto",
      marginRight: "auto",
    }}
  >
    {/* ✅ Top Header Section */}
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ margin: "0", color: "#1976d2" }}>
        Mechanic: {mechanic}
      </h2>

      <p style={{ marginTop: "6px", color: "#555", fontSize: "15px" }}>
        Date Range:{" "}
        <b>{inTime.format("DD MMM YYYY")}</b> →{" "}
        <b>{toTime.format("DD MMM YYYY")}</b>
      </p>
    </div>

    {/* ✅ Work Table Header */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontWeight: "bold",
        padding: "12px 0",
        borderBottom: "2px solid #1976d2",
        fontSize: "16px",
      }}
    >
      <span>Work</span>
      <span>Price</span>
    </div>

    {/* ✅ Work List */}
    {filteredList.map((item, index) => (
      <div
        key={index}
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 0",
          borderBottom: "1px solid #eee",
          fontSize: "15px",
        }}
      >
        <span style={{color: "#421b1b", marginTop: "6px", fontWeight: "600"}}>{item.work}</span>
        <span style={{ fontWeight: "600" }}>₹{item.price}</span>
      </div>
    ))}

    {/* ✅ Total */}
    <div
      style={{
        marginTop: "18px",
        display: "flex",
        justifyContent: "space-between",
        fontWeight: "bold",
        fontSize: "17px",
        color: "green",
        borderTop: "2px solid #ddd",
        paddingTop: "12px",
      }}
    >
      <span>Total Labour Price</span>
      <span>₹{totalLabourPrice}</span>
    </div>
  </div>
) : (
  /* ✅ Show Icon When No Data */
  <div
    style={{
      marginTop: "40px",
      textAlign: "center",
    //   padding: "40px",
    //   borderRadius: "12px",
    //   background: "#fff",
    //   boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
    //   width: "500px",
      marginLeft: "auto",
      marginRight: "auto",
    }}
  >
    <ManageAccountsOutlinedIcon
      style={{
        fontSize: "70px",
        color: "#999",
        marginBottom: "10px",
      }}
    />

    <h3 style={{ margin: 0, color: "#444" }}>
      No Work Found
    </h3>

    <p style={{ color: "#777", marginTop: "6px" }}>
      No labour data available for this mechanic in selected date range.
    </p>
  </div>
)}






        </div >
    );
};

export default Labour;
