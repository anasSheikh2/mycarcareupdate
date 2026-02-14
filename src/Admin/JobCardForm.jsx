import React, { useState, useEffect, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  TextField,
  Button,
  Card,
  Grid, CardContent, Autocomplete
} from '@mui/material';
import './job.css';
import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import Dialog from '@mui/material/Dialog';
import Popover from '@mui/material/Popover';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/DriveFileRenameOutline';
import AddIcon from '@mui/icons-material/AddCircle';
import RemoveIcon from '@mui/icons-material/CancelOutlined';
import Typography from '@mui/material/Typography';
import { blue } from '@mui/material/colors';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import PendingIcon from '@mui/icons-material/History';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useUser } from '../Context/UserProvider';
import axios from 'axios';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import moment from 'moment';

const emails = ['username@gmail.com', 'user02@gmail.com'];


// const createData = (name) => ({
//   name,

// });

// const initialData = [createData('Row 1')];

const carsData = {
  "Maruti Suzuki": ["Swift", "Baleno", "WagonR", "Alto", "Dzire", "Ertiga", "Grand Vitara", "Fronx"],
  "Hyundai": ["Creta", "Venue", "Verna", "i20", "i10", "Aura", "Tucson"],
  "Tata Motors": ["Nexon", "Harrier", "Safari", "Punch", "Tiago", "Altroz", "Tigor"],
  "Mahindra": ["Scorpio", "Thar", "XUV700", "Bolero", "XUV300", "Marazzo"],
  "Honda": ["City", "Amaze", "Jazz", "WR-V"],
  "Toyota": ["Innova", "Fortuner", "Glanza", "Hyryder", "Hilux", "Camry"],
  "Kia": ["Seltos", "Sonet", "Carnival", "Carens"],
  "Volkswagen": ["Polo", "Virtus", "Taigun", "Tiguan"],
  "Skoda": ["Octavia", "Superb", "Kushaq", "Slavia"],
  "Renault": ["Kwid", "Triber", "Kiger", "Duster"],
  "Nissan": ["Magnite", "Kicks"],
  "MG Motors": ["Hector", "Astor", "Gloster", "ZS EV"]

}


function SimpleDialog(props) {
  const { onClose, selectedValue, anchorEl, jobList, handleJ } = props;
  const open = Boolean(anchorEl);

  const handleClose = () => {
    onClose(selectedValue);
  };




  const func = (jobCard) => {
    handleJ(jobCard)
    onClose(selectedValue)
  }

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={handleClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
    >


      <DialogTitle fontWeight='700' fontFamily='sans-serif' fontSize='1.1rem'>Pending Jobcard</DialogTitle>
      <List sx={{ pt: 0 }}>
        {/* jobCardsList.map((jobCard, index) => (
        <p  style={{fontSize:12,color:"blue"}} key={index} value={jobCard.customerName}>
          Job Card {index + 1} {jobCard.customerName}
        </p>
      )) */}
        {jobList.map((jobCard) => (
          <ListItem disableGutters key={jobCard.customerName} value={jobCard.customerName}>
            <ListItemButton onClick={() => func(jobCard)}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: blue[100], color: blue[600] }}>
                  <PersonIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primaryTypographyProps={{ style: { fontFamily: 'sans-serif', fontSize: '0.9rem', fontWeight: 'bold' } }}
                primary={`${jobCard.customerName} - (${jobCard.jobNo})`}
              />
            </ListItemButton>
          </ListItem>

        ))}

      </List>
    </Popover>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  anchorEl: PropTypes.any,
  selectedValue: PropTypes.string.isRequired,
};


export default function JobCardForm({ editJob }) {

  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem('vehicleData');
    return savedData ? JSON.parse(savedData) : [
      {
        name: 'Vehicle 1',
        selectedManufacturer: '',
        selectedModel: '',
        engineNo: '',
        modelYear: '',
        chassisNo: '',
        vehicleNumber: '',
        odoMeter: '',
      },
      // Add more rows as needed
    ];
  });
  const [customerName, setCustomerName] = useState(() => {
    // Retrieve from local storage on initial load
    const saveName = localStorage.getItem('cusName');
    return saveName ? JSON.parse(saveName) : ''
  });
  const [custMobileNumber, setCustMobileNumber] = useState(() => {
    const mobNumber = localStorage.getItem('mobNum');
    return mobNumber ? JSON.parse(mobNumber) : ''
  });
  const [custAddress, setCustAddress] = useState(() => {
    const custAdd = localStorage.getItem('custAdd');
    return custAdd ? JSON.parse(custAdd) : ''
  });
  const [pendingJobNo, setPendingJobNo] = useState('');
  const [rows, setRows] = useState(() => {
    // Retrieve from local storage on initial load
    const savedRows = localStorage.getItem('partsData');
    return savedRows ? JSON.parse(savedRows) : [
      { id: 1, partName: '', partNumber: '', unit: '', maxqty: 0, qty: 0, totalPrice: 0 },
      // Add more rows as needed
    ];
  });

  const [rows2, setRows2] = useState(() => {
    const savedRows2 = localStorage.getItem('mechanicsData');
    return savedRows2 ? JSON.parse(savedRows2) : [
      { id: 1, mechanic: '', work: '', price: 0 },
      // Add more rows as needed
    ];
  });
  const [jobCardsList, setJobCardsList] = useState([]);
  const [selectedJobCard, setSelectedJobCard] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedValue, setSelectedValue] = useState(emails[1]);
  const [List, setList] = useState([]);
  const [inTime, setInTime] = useState(null);
  const [remark, setRemark] = useState('');
  const [outTime, setOutTime] = useState(null);
  const [getParts, setGetParts] = useState([]);
  const [spinner, setSpinner] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [changeField, setChangeField] = useState(false);
  const [changeField2, setChangeField2] = useState(false);
  const [machenicList, setMechanicsList] = useState([]);
  const [storeEditJob, setStoreEditJob] = useState(null);
  const [recieved, setReceived] = useState([{ rec: 0, due: 0, date: new Date(),disc :0  }]);
  const [due, setDue] = useState(0);
  // const [pendingJobNo, setPendingJobNo] = useState('');
  const { companyDetail } = useUser();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const cellStyle = { fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1rem', marginTop: '4%' };


  useEffect(() => {

    getJonCardList()
    getFun()
    fetchMechanics()
  }, []);




  useEffect(() => {
    localStorage.setItem('partsData', JSON.stringify(rows));
    localStorage.setItem('mechanicsData', JSON.stringify(rows2));
    localStorage.setItem('vehicleData', JSON.stringify(data));
    localStorage.setItem('cusName', JSON.stringify(customerName));
    localStorage.setItem('mobNum', JSON.stringify(custMobileNumber));
    localStorage.setItem('custAdd', JSON.stringify(custAddress));
    // localStorage.setItem('pendJob', JSON.stringify(pendingJobNo));

  }, [rows, rows2, data, customerName, custMobileNumber, custAddress]);


  useEffect(() => {
    if (editJob !== null) {
      console.log(">>>>>>>>>>>>>>", editJob);
      setStoreEditJob(editJob); // Assuming editJob is an array
      const [editJobCard] = editJob;

      // Parse date fields (ensure they are valid dates)
      const inTime = moment(editJobCard.inTimeDate);
      const outTime = moment(editJobCard.outTimeDate);

      // Only set dates if they are valid
      if (inTime.isValid()) setInTime(inTime);
      if (outTime.isValid()) setOutTime(outTime);

      setSelectedJobCard(editJobCard);
      setCustomerName(editJobCard.customerName);
      setPendingJobNo(editJobCard.jobNo);
      setCustMobileNumber(editJobCard.custMobileNumber);
      setCustAddress(editJobCard.custAddress);
      setData(editJobCard.data);
      setRows(editJobCard.parts);
      setRows2(editJobCard.mechanics);

    }
  }, [editJob]);



  const handleClickOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleTextInputRemark = (e) => {
  setRemark(e.target.value);
};


  const handleClose = (value) => {
    setAnchorEl(null);
    setSelectedValue(value);
  };

  // Calculate total parts price
  const totalPartsPrize = () => rows.reduce((sum, row) => sum + row.totalPrice, 0);

  // Calculate total mechanics charges
  const totalWorkCharge = () => rows2.reduce((sum, row) => sum + row.price, 0);

  const storeTotalAmount = () => {
    console.log('totalPartsPrize()', totalPartsPrize(), totalWorkCharge())


    // setReceived((prevReceived) => [
    //   { ...prevReceived[0], due: Number(totalPartsPrize()) + Number(totalWorkCharge()) }
    // ])

    const duee =[ { rec: 0, due: Number(totalPartsPrize()) + Number(totalWorkCharge()), date: new Date() }]

    return duee


  }

  const getJonCardList = () => {
    const storedJobCards = JSON.parse(localStorage.getItem(`${companyDetail.workshopName}jobCardsData`)) || [];
    setJobCardsList(storedJobCards.reverse());


  }



  const onRecChange = (event) => {
    setReceived((prevReceived) => [
      { ...prevReceived[0], rec: event.target.value }
    ])
    

    const dueAmt = ((totalWorkCharge() + totalPartsPrize()) - (Number(discount || 0) + Number(event.target.value || 0))).toFixed(2)
    setReceived((prevReceived) => [
      { ...prevReceived[0], due: dueAmt }
    ])
  }

  const onDisChange = (event) => {
    setReceived((prevReceived) => [
      { ...prevReceived[0], disc: event.target.value }
    ])
    

    const dueAmt = ((totalWorkCharge() + totalPartsPrize()) - Number(event.target.value || 0)).toFixed(2)
    console.log('dueAmtdueAmt',dueAmt)
    setReceived((prevReceived) => [
      { ...prevReceived[0], due: dueAmt }
    ])
  }


  const partDetailsMap = getParts.flatMap(entry => entry.partsEntry)
    .reduce((acc, part) => {
      if (part.partNumber) {
        acc[part.partNumber] = {
          desc: part.desc,
          unit: part.unit,
          qty: part.qty,
        };
      }
      return acc;
    }, {});


  const handleInputChange = useCallback((id, field, value) => {
    const updatedRows = rows.map(row => {
      if (row.id === id) {
        const updatedRow = {
          ...row,
          [field]: field === 'qty' || field === 'unit' ? parseFloat(value) : value
        };

        // Recalculate totalPrice when either qty or unit changes
        if (field === 'qty' || field === 'unit') {
          updatedRow.totalPrice = (updatedRow.qty || 0) * (updatedRow.unit || 0);
        }

        return updatedRow;
      }
      return row;
    });

    // Only update state if rows have changed
    if (JSON.stringify(rows) !== JSON.stringify(updatedRows)) {
      setRows(updatedRows);
    }
  }, [rows]);


  const addRow = () => {
    const newRow = { id: rows.length + 1, desc: '', partNumber: '', qty: 0, price: '', totalPrice: 0 };
    setRows([...rows, newRow]);
  };

  const removePartsRow = (id) => {
    const updatedRows = rows.filter(row => row.id !== id);
    setRows(updatedRows);
  };

  const handleInputChange2 = (id, field, value) => {
    const updatedRows2 = rows2.map(row => {
      if (row.id === id) {
        const updatedRow = { ...row, [field]: field === 'price' ? parseFloat(value) : value };
        return updatedRow;
      }
      return row;
    });
    setRows2(updatedRows2);
  };

  const handleAddRow2 = () => {
    const newRow = { id: rows2.length + 1, mechanic: '', work: '', price: 0 };
    setRows2([...rows2, newRow]);
  };
  const removeMachenicRow = (id) => {
    const updatedRows = rows2.filter(row => row.id !== id);
    setRows2(updatedRows);
  };


  // Handle manufacturer selection
  const handleManufacturerChange = (rowIndex, event) => {
    const updatedData = data.map((row, index) => {
      if (index === rowIndex) {
        return { ...row, selectedManufacturer: event.target.value, selectedModel: '' };
      }
      return row;
    });
    setData(updatedData);
  };
  // Handle model selection
  const handleModelChange = (rowIndex, event) => {
    const updatedData = data.map((row, index) => {
      if (index === rowIndex) {
        return { ...row, selectedModel: event.target.value };
      }
      return row;
    });
    setData(updatedData);
  };
  // Handle text input changes
  const handleTextInputChange = (rowIndex, event, field) => {
    const updatedData = data.map((row, index) => {
      if (index === rowIndex) {
        return { ...row, [field]: event.target.value };
      }
      return row;
    });
    setData(updatedData);
  };

  const handleTextInputCustomerName = (event) => setCustomerName(event.target.value);

  const handleTextInputMobileNumber = (event) => setCustMobileNumber(event.target.value);

  const handleTextInputAddress = (event) => setCustAddress(event.target.value);

  // Store job pending
  const storeData = () => {
    const date = new Date();

    const year = date.getFullYear();     // Get the year
    const month = date.getMonth() + 1;   // Get the month (0-11, so +1 for 1-12)
    const day = date.getDate();          // Get the day of the month
    const hours = date.getHours();       // Get the hour (0-23)
    const minutes = date.getMinutes();   // Get the minutes (0-59)
    const seconds = date.getSeconds();   // 
    const jobCardData = {
      inTimeDate: inTime,
      outTimeDate: outTime,
      customerName,
      custMobileNumber,
      custAddress,
      data,
      parts: rows,
      mechanics: rows2,
      jobNo: `JC${year}${month}${day}${hours}${minutes}${seconds}`
    };

    let updatedData;
    if (selectedJobCard) {
      // Update existing job card
      updatedData = jobCardsList.map(jobCard =>
        jobCard.customerName === selectedJobCard.customerName ? jobCardData : jobCard
      );
    } else {

      // Add new job card
      updatedData = [...jobCardsList, jobCardData];
    }

    try {
      // Save data to localStorage
      localStorage.setItem(`${companyDetail.workshopName}jobCardsData`, JSON.stringify(updatedData));

      // Reset the form
      emptyField();
    } catch (error) {
      alert(`Not open job`);
    }
  };


  // Empty field
  function emptyField() {
    console.log('dataaa', data)
    setCustomerName('');
    setDiscount(0);
    setCustMobileNumber('');
    setCustAddress('');
    setData([{ chassisNo: "", modelYear: '', engineNo: "", name: "", odoMeter: "", selectedManufacturer: "", selectedModel: "", ehicleNumber: "" }])
    setRows([{ id: 1, desc: '', partNumber: '', qty: 0, unit: 0, totalPrice: 0 }]);
    setRows2([{ id: 1, mechanic: '', work: '', price: 0 }]);
    setSelectedJobCard(null);
    localStorage.setItem('pendJob', JSON.stringify(''));

  }


  // Submit or New Job
  const handleNewForm = (indicate) => {
    var isSubmit = indicate === 'isSubmit'

    if (customerName === '') {
      alert('Please enter customer name');
    } else if (custMobileNumber === '') {
      alert('Please enter phone number');
    }
    else if (custMobileNumber.length !== 10) {
      alert('Please enter 10 Digit Number');
    }


    else if (data[0].selectedManufacturer === '') {
      alert('Please select car company');
    }

    else if (data[0].selectedModel === '') {
      alert('Please select car model');
    }

    else if (data[0].vehicleNumber === '') {
      alert('Please select vehicle Number');
    }






    else if (inTime === null && isSubmit) {
      alert('Please Select In Date Time');

    }
    else if (outTime === null && isSubmit) {
      alert('Please Select Out Date Time');

    }




    else {

      if (!isSubmit) {
        setShowPopup(!showPopup)

      }
      else if ((rows[0].qty === 0) && (rows2[0].price === 0 || !rows2[0].price || !rows2[0].work === "")) {
        alert('Please Fill Parts Or Work Entry');

      }
      else {
       var dueAmt = storeTotalAmount()


        if (recieved[0].rec === 0) {
          handleSubmit(dueAmt)

        }
        else {
          handleSubmit()
        }

      }




    }
  };


  // on submit Remove Pending Job

  const pendingJobRemove = (jobNo) => {
    const filterJobCard = jobCardsList.filter((item, ind) => {
      return jobNo !== item.jobNo
    })
    localStorage.setItem(`${companyDetail.workshopName}jobCardsData`, JSON.stringify(filterJobCard));
    getJonCardList();

  }
  // finalSubmit
  const handleSubmit = async (due) => {
    setSpinner(true)
    const date = new Date();
    const year = date.getFullYear();     // Get the year
    const month = date.getMonth() + 1;   // Get the month (0-11, so +1 for 1-12)
    const day = date.getDate();          // Get the day of the month
    const hours = date.getHours();       // Get the hour (0-23)
    const minutes = date.getMinutes();   // Get the minutes (0-59)
    const seconds = date.getSeconds();   // Get the seconds (0-59)

    const jobCardData = {
      inTimeDate: inTime,
      outTimeDate: outTime,
      customerName,
      custMobileNumber,
      custAddress,
      data,
      parts: rows,
      mechanics: rows2,
      discount: discount,
      remark:remark,

      recieved: due !== undefined ? due :recieved,
      jobNo: (pendingJobNo !== '' ? pendingJobNo : `JC${year}${month}${day}${hours}${minutes}${seconds}`)
    };

    console.log('jobCardDatatttt', jobCardData.jobNo);

    try {
      // Step 1: Fetch existing data from the single key
      const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList/data.json`);
      const existingData = await res.json() || [];

      // Step 2: Append new entry to the existing data
      existingData.push(jobCardData);

      // Step 3: Store the updated data back under the same key
      const updateRes = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList/data.json`,
        {
          method: "PUT",  // Use PUT to overwrite the data
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(existingData)  // Save the updated array
        });

      if (true) {
        setSpinner(false)
        toast("Job Card Submitted");

        await emptyField()
        await setPartsEntry()
        await pendingJobRemove(jobCardData.jobNo)
        await getFun()

      } else {
        alert('Job Card Not Submitted');
      }
    } catch (error) {
      setSpinner(false)
      console.error('Error submitting job card:', error);
      alert('Job Card Submission Failed');
    }
  };

  // PendingSubmit

  const pendingFinal = async () => {
    try {
      await storeData()
      await getJonCardList()
      await setShowPopup(!showPopup)
    }
    catch {
      console.error('Error')

    }
  }


  function priceRow(qty, unit) {
    return qty * unit;
  }


  const setPartsEntry = async () => {
    try {
      // Fetch existing data from Firebase
      const res = await axios.get(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}parts/data.json`);
      const existPartsData = res.data ? [...res.data] : [];

      // Iterate through the rows and update existing parts or add new parts
      rows.forEach(item => {
        let partUpdated = false;

        // Check if part already exists in the existing data
        existPartsData.forEach(entry => {
          entry.partsEntry.forEach(part => {
            if (part.partNumber === item.partNumber) {
              console.log('already', part)
              console.log('now', item)
              // Convert part.unit and item.unit to numbers to ensure proper numeric addition
              part.unit = Number(part.unit) - Number(item.qty);
              part.price = priceRow(part.unit, part.qty); // Recalculate price
              partUpdated = true;
            }
          });
        });

        // If the part doesn't exist, add the new part entry
        if (!partUpdated) {
          existPartsData.push({
            LastEntryDate: new Date(),
            partsEntry: [{
              partNumber: item.partNumber,
              desc: item.desc,
              qty: item.qty,
              unit: item.unit,
              price: item.price,
              details: item.details || "Additional details about this item.",
            }]
          });
        }
      });

      // Update Firebase with the new data
      await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}parts/data.json`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(existPartsData)

      }).then((res) => {
        if (res) {

          console.log('parts Set')

        }
      })

    } catch (error) {
      console.error('Unable to post data', error);
    }
  }


  const habdleget = async () => {
    await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList.json`).then(res => res.json()).then(res => setList(res.data)
    )
  }


  // PendingList for Filled Input

  const handleJobCardSelection = (jobCard) => {
    console.log('_________________________', jobCard)
    setStoreEditJob(null); // Assuming editJob is an array

    setSelectedJobCard(jobCard);
    setCustomerName(jobCard.customerName);
    setPendingJobNo(jobCard.jobNo)
    setCustMobileNumber(jobCard.custMobileNumber);
    setCustAddress(jobCard.custAddress);
    setData(jobCard.data);
    setRows(jobCard.parts);
    setRows2(jobCard.mechanics);
  };


  const inTimeFun = (timeDate) => {
    const date = new Date(timeDate);

    // Convert to local time (from UTC)
    const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: true };
    const timeString = date.toLocaleTimeString('en-US', optionsTime);

    // Extract date as "02 Sep 2024"
    const optionsDate = { day: '2-digit', month: 'short', year: 'numeric' };
    const dateString = date.toLocaleDateString('en-GB', optionsDate);

    // Combine time and date
    return `${timeString} ${dateString}`;
  }


  const getFun = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}parts/data.json`);
      const data = await res.json();
      if (data !== null && data !== undefined) {
        setGetParts(data);
        console.log('daaaa', data)

      }
    } catch (error) {
      console.error('Unable to fetch data', error);

    }
  };



  const handlePartNumberChange = (id, newValue) => {
    const selectedPart = partDetailsMap[newValue] || {};

    const updatedRows = rows.map(row => {

      console.log('allPartsData', selectedPart.unit)
      console.log('allPartsData2', selectedPart.qty)
      if (row.id === id) {
        // Update partNumber, partName, unit, and qty in one go

        if (selectedPart.unit !== undefined && selectedPart.qty !== undefined) {
          return {
            ...row,
            partNumber: newValue,
            desc: selectedPart.desc,
            unit: parseFloat(selectedPart.qty),
            qty: parseFloat(selectedPart.unit),
            maxqty: parseFloat(selectedPart.unit),
            totalPrice: parseFloat(selectedPart.unit) * parseFloat(selectedPart.qty),
          };
        }
        else {
          return {
            ...row,
            partNumber: newValue,
            desc: selectedPart.desc,
            unit: parseFloat(0),
            qty: parseFloat(0),
            maxqty: parseFloat(0),
            totalPrice: parseFloat(0) * parseFloat(0),
          };
        }
      }


      // console.log('',  row)
      return row;
    });

    // Only update state if rows have changed
    if (JSON.stringify(rows) !== JSON.stringify(updatedRows)) {
      console.log('Updated rows:', updatedRows);
      setRows(updatedRows);
    }
  };

  const fetchMechanics = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
      const data = await res.json();

      // Assuming data is an object with keys representing mechanics
      const mechanicsArray = Object.values(data || {}); // Converts object to array
      setMechanicsList(mechanicsArray);
    } catch (error) {
      console.error('Error fetching mechanics line 732:', error);
    }
  }


  return (
    <>
      <div style={{ marginLeft: "96%" }}>
        <Dialog
          fullScreen={fullScreen}
          open={showPopup}
          onClose={showPopup}
          aria-labelledby="responsive-dialog-title"
        >
          <DialogTitle style={cellStyle} id="responsive-dialog-title">
            {`Are you sure to open new Job Form ?`}
          </DialogTitle>

          <DialogActions>
            <Button style={cellStyle} autoFocus onClick={pendingFinal}>
              Yes
            </Button>
            <Button style={cellStyle} onClick={() => { setShowPopup(!showPopup) }} autoFocus>
              No
            </Button>
          </DialogActions>
        </Dialog>
        {/* Pending open icon */}

        <Stack spacing={4} direction="row" sx={{ color: 'action.active' }} onClick={handleClickOpen}>
          <Badge color="secondary" badgeContent={jobCardsList.length}>
            <PendingIcon />
          </Badge>
        </Stack>

        {/* Pending Dropdown  */}
        <SimpleDialog
          selectedValue={selectedValue}
          anchorEl={anchorEl}
          onClose={handleClose}
          jobList={jobCardsList}
          handleJ={handleJobCardSelection}
        />
      </div>
      {spinner ? <div style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "center", marginTop: "13%" }}>
          <CircularProgress size={40} />
        </Box>
      </div> :
        <TableContainer component={Paper} className="job-card-container">


          {/* Customer and Vehicle Information */}
          <Table >
            <TableBody style={{
              backgroundColor: "#FFFAFA",
              boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.2)",  // Stronger shadow
              borderRadius: "12px",  // Optional, to round the edges for a soft look
              padding: "16px"  // Optional, adds padding for spacing inside the table body
            }}>
              {data.map((row, rowIndex) => (
                <TableRow key={row.name}>
                  <TableCell>
                    <h6 style={cellStyle} className="textLabel">Customer Name</h6>
                    <TextField
                      value={customerName}
                      onChange={handleTextInputCustomerName}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />
                    <div style={{ display: "flex" }}>
                      <h6 style={cellStyle} className="textLabel">Vehicle Company</h6>
                      <EditIcon style={{ alignSelf: "center" }} onClick={() => setChangeField(!changeField)} />
                    </div>
                    {changeField ? <TextField
                      value={row.selectedManufacturer}
                      onChange={(event) => handleManufacturerChange(rowIndex, event)}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    /> :
                      <Select
                        value={row.selectedManufacturer}
                        onChange={(event) => handleManufacturerChange(rowIndex, event)}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }}

                      >
                        {Object.keys(carsData).map((item) => (
                          <MenuItem style={{ ...cellStyle, fontSize: '0.9rem', marginTop: '1%', fontWeight: '500' }} key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>}
                    <h6 style={cellStyle} className="textLabel">Engine No</h6>
                    <TextField
                      value={row.engineNo}
                      onChange={(event) => handleTextInputChange(rowIndex, event, 'engineNo')}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />

                    <h6 style={cellStyle} className="textLabel">Model Year</h6>
                    <TextField
                      value={row.modelYear}
                      onChange={(event) => handleTextInputChange(rowIndex, event, 'modelYear')}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />

                  </TableCell>
                  <TableCell>
                    <h6 style={cellStyle} className="textLabel">Mobile Number</h6>
                    <TextField
                      value={custMobileNumber}
                      onChange={handleTextInputMobileNumber}
                      fullWidth
                      type='number'
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />
                    <div style={{ display: "flex" }}>
                      <h6 style={cellStyle} className="textLabel">Vehicle Model</h6>
                      <EditIcon style={{ alignSelf: "center" }} onClick={() => setChangeField2(!changeField2)} />
                    </div>
                    {changeField || changeField2 ?
                      <TextField
                        value={row.selectedModel}
                        onChange={(event) => handleModelChange(rowIndex, event)}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                      />
                      :
                      <Select
                        value={row.selectedModel}
                        onChange={(event) => handleModelChange(rowIndex, event)}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }}

                      >
                        {(carsData[row.selectedManufacturer] || []).map((model) => (
                          <MenuItem style={{ ...cellStyle, fontSize: '0.9rem', marginTop: '1%', fontWeight: '500' }} key={model} value={model} >
                            {model}
                          </MenuItem>
                        ))}
                      </Select>}
                    <h6 style={cellStyle} className="textLabel">Chassis No</h6>
                    <TextField
                      value={row.chassisNo}
                      onChange={(event) => handleTextInputChange(rowIndex, event, 'chassisNo')}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />
                    <h6 style={cellStyle} className="textLabel">In Time/Date</h6>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DateTimePicker
                        value={inTime}
                        onChange={(newValue) => {
                          setInTime(newValue);
                        }}
                        sx={{ width: '100%', height: '50px' }}
                        renderInput={(params) => <TextField {...params} sx={{ height: '100px' }} />}
                        disabled={storeEditJob !== null ? true : false}
                      />
                    </LocalizationProvider>


                  </TableCell>

                  <TableCell>
                    <h6 style={cellStyle} className="textLabel">Address</h6>
                    <TextField
                      value={custAddress}
                      onChange={handleTextInputAddress}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />
                    <h6 style={cellStyle} className="textLabel">Vehicle Number</h6>
                    <TextField
                      value={row.vehicleNumber}
                      onChange={(event) => handleTextInputChange(rowIndex, event, 'vehicleNumber')}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />
                    <h6 style={cellStyle} className="textLabel">Odometer</h6>
                    <TextField
                      value={row.odoMeter}
                      onChange={(event) => handleTextInputChange(rowIndex, event, 'odoMeter')}
                      fullWidth
                      size="small"
                      margin="dense"
                      className="custom-text-field"
                      InputProps={{
                        style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                      }}
                    />
                    <h6 style={cellStyle} className="textLabel">Out Time/Date</h6>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DateTimePicker
                        value={outTime}
                        onChange={(newValue) => {
                          setOutTime(newValue);
                        }}

                        sx={{ width: '100%', height: '50px' }}
                        renderInput={(params) => <TextField {...params} sx={{ height: '100px' }} />}
                      />
                    </LocalizationProvider>

                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Parts Table */}
          <div style={{ position: 'relative', paddingBottom: '50px' }}>
            <Table style={{ backgroundColor: "#FFF5EE" }}>
              <TableHead>
                <TableRow>
                  <TableCell style={cellStyle}>Part Name</TableCell>
                  <TableCell style={cellStyle}>Part Number</TableCell>
                  <TableCell style={cellStyle}>MRP</TableCell>
                  <TableCell style={cellStyle}>Quantity</TableCell>
                  <TableCell style={cellStyle}>Total Price</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, index) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <TextField
                        value={row.desc}
                        onChange={(event) => handleInputChange(row.id, 'desc', event.target.value)}
                        fullWidth
                        size="small"
                        margin="dense"
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Autocomplete
                        value={row.partNumber}
                        onChange={(event, newValue) => handlePartNumberChange(row.id, newValue)}
                        options={getParts.flatMap((entry) =>
                          entry.partsEntry
                            .filter(part => part.partNumber !== '')
                            .map(part => part.partNumber !== undefined ? part.partNumber : '')
                        )}
                        style={{ fontSize: 5 }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            size="small"
                            margin="dense"
                            sx={{
                              width: 300,
                              '& .MuiInputBase-input': { // Style for the input text
                                fontWeight: '600',
                                fontFamily: 'sans-serif',
                                fontSize: 14,
                              },
                            }}
                          />
                        )}
                        sx={{
                          width: 300,
                          '& .MuiAutocomplete-input': { // Style for the selected value in Autocomplete
                            fontWeight: '600',
                            fontFamily: 'sans-serif',
                            fontSize: 14,
                          },
                        }}
                        ListboxProps={{
                          sx: {
                            backgroundColor: 'white', // Dropdown background color
                            '& .MuiAutocomplete-option': {
                              color: 'black', // Change the text color of the options to red
                              fontFamily: 'sans-serif', fontSize: '1rem', marginTop: '1%', fontWeight: '500'

                            }

                          },
                        }}
                      />




                    </TableCell>
                    <TableCell>
                      {/* Price input field */}
                      <TextField
                        type="number"
                        value={row.unit}
                        onChange={(event) => handleInputChange(row.id, 'unit', event.target.value)}
                        fullWidth
                        size="small"
                        margin="dense"
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                      />
                    </TableCell>
                    <TableCell>

                      {/* Quantity input field */}


                      <TextField
                        type="number"
                        value={row.qty}
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                        onChange={(event) => {
                          const newValue = event.target.value;

                          // Allow empty string for backspace
                          if (newValue === '') {
                            handleInputChange(row.id, 'qty', '');
                            return;
                          }

                          const parsedValue = parseInt(newValue, 10);

                          // Validate value if it's a valid number
                          if (!isNaN(parsedValue) && parsedValue >= 0 && parsedValue <= row.maxqty) {
                            handleInputChange(row.id, 'qty', parsedValue);
                          }
                        }}
                        fullWidth
                        size="small"
                        margin="dense"
                      />

                    </TableCell>
                    <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>
                      {/* Display total price */}
                      {row.totalPrice !== null ? row.totalPrice.toFixed(2) : null}
                    </TableCell>
                    <div style={{ alignItems: "center", position: 'absolute', marginTop: "2%", right: '1%' }}>
                      {index !== 0 ?

                        <RemoveIcon style={{ fontSize: 17, color: "tomato" }} onClick={() => removePartsRow(row.id)} />
                        : null}
                    </div>

                  </TableRow>
                ))}

                <TableRow>
                  <TableCell align="left">
                    <Button variant="contained" style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 12, backgroundColor: "#004d99" }} onClick={addRow}>Add</Button>


                  </TableCell>
                  <TableCell colSpan={5} align="right">
                    <h6 style={cellStyle}>
                      Total Price: {totalPartsPrize().toFixed(2)} ₹
                    </h6>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
            {/* Mechanics Table */}
            <Table style={{ backgroundColor: '#fff2e6', marginBottom: "0.5%", }}>
              <TableHead>
                <TableRow>
                  <TableCell style={cellStyle}>Mechanic</TableCell>
                  <TableCell style={cellStyle}>Work</TableCell>
                  <TableCell style={cellStyle}>Charges</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows2.map((row, index) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      {/* <TextField
                        value={row.mechanic}
                        onChange={(event) => handleInputChange2(row.id, 'mechanic', event.target.value)}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                      />  */}
                      <Select
                        value={row.mechanic}
                        onChange={(event) => handleInputChange2(row.id, 'mechanic', event.target.value)}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }}

                      >
                        {machenicList.map((mac) => (
                          <MenuItem style={{
                            fontFamily: 'sans-serif', fontSize: '1rem', marginTop: '1%', fontWeight: '500'
                          }} key={mac} value={mac.name}>
                            {mac.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </TableCell>
                    
                    <TableCell>
                      <TextField
                        value={row.work}
                        onChange={(event) => handleInputChange2(row.id, 'work', event.target.value)}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="number"
                        value={row.price}
                        onChange={(event) => handleInputChange2(row.id, 'price', parseFloat(event.target.value))}
                        fullWidth
                        size="small"
                        margin="dense"
                        className="custom-text-field"
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                      />
                    </TableCell>
                    <div style={{ marginTop: "80%" }}>
                      {index !== 0 ?
                        <RemoveIcon style={{ fontSize: 17, color: "tomato" }} onClick={() => removeMachenicRow(row.id)} />
                        : null}
                    </div>
                  </TableRow>
                ))}

                {/* Add total price row */}
                <TableRow>
                  <TableCell align="left">
                    <Button variant="contained" style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 12, backgroundColor: "#004d99" }} onClick={handleAddRow2}>Add</Button>

                  </TableCell>
                  <TableCell colSpan={3} align="right">
                    <h6 style={cellStyle}>
                      Total Charges : {totalWorkCharge().toFixed(2)} ₹

                    </h6>
                  </TableCell>
                  {/* <TableCell align="right" style={{ fontWeight: 'bold' }}>
              {totalWorkCharge().toFixed(2)}
            </TableCell> */}
                </TableRow>
              </TableBody>
            </Table>
 <TextField
  label="Remark"
  value={remark}
  onChange={handleTextInputRemark}
  fullWidth
  size="small"
  margin="dense"
  multiline
  rows={3}
  placeholder="Enter remarks here..."
  className="custom-text-field"
  InputProps={{
    style: {
      fontWeight: '600',
      fontFamily: 'sans-serif',
      fontSize: 14
    }
  }}
/>

            <div style={{ display: "flex", justifyContent: "space-between" }}>

              <Button style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14, marginLeft: "1%", marginTop: '9%', marginBottom: '1%', fontWeight: "bold", width: "20%", height: 40, backgroundColor: "#004d99" }} variant="contained" onClick={() => handleNewForm('isSubmit')}>Submit</Button>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', padding: '10px' }}>

                <strong style={cellStyle} >
                  Total Amount: {(totalWorkCharge() + totalPartsPrize()).toFixed(2)} ₹
                </strong>

                {/* <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px', width: '100%', justifyContent: 'flex-end' }}>
                  <strong className="textLabel" style={{ ...cellStyle, marginRight: "5%" }}>Discount</strong>
                  <TextField
                    value={recieved[0].disc}
                    placeholder='₹'
                    onChange={(event) => onDisChange(event)}
                    size="small"
                    style={{ width: '80px' }} // Use fixed width instead of percentage
                    margin="dense"
                    className="custom-text-field"
                    InputProps={{
                      style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                    }}
                    type='number'
                  />
                </div> */}
                <strong style={cellStyle} >
                  Due Amount:  {recieved[0]?.due !== 0 ? recieved[0]?.due : (totalWorkCharge() + totalPartsPrize()).toFixed(2)}
                </strong>


                {/* <strong style={{ ...cellStyle, marginTop: "10%" }}>
                  Due Amount: {((totalWorkCharge() + totalPartsPrize()) - (Number(discount || 0) + Number(recieved[0].rec || 0))).toFixed(2)} ₹
                </strong> */}
                {/* <strong style={{ ...cellStyle, marginTop: "10%" }}>
                  Due Amount: {due} ₹
                </strong> */}
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px', width: '100%', justifyContent: 'flex-end' }}>
                  <strong className="textLabel" style={{ ...cellStyle, marginRight: "5%" }}>Recieved</strong>
                  <TextField
                    value={recieved[0].rec}
                    placeholder='₹'
                    onChange={(event) => onRecChange(event)}
                    size="small"
                    style={{ width: '80px' }} // Use fixed width instead of percentage
                    margin="dense"
                    className="custom-text-field"
                    placeholder='₹'
                    InputProps={{
                      style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                    }}
                    type='number'

                  />
                </div>
              </div>

            </div>

          </div>


          {/* <div className="footer"> */}
          {/* <Button variant="contained" color="primary" onClick={() => handleNewForm()}>New Job Card</Button> */}
          {/* </div> */}

          <div style={{ position: "fixed", bottom: "4%", right: "1%", zIndex: 1 }}>
            <AddIcon
              onClick={() => handleNewForm()}
              style={{
                fontSize: 60,
                color: "#004d99",
              }}
            />
          </div>

        </TableContainer >}
      <ToastContainer
        position="top-center"  // Show toast at the top center
        autoClose={1500}       // Auto close after 2 seconds
        hideProgressBar={true} // Hide the progress bar
        closeOnClick           // Close on click
        pauseOnHover           // Pause on hover
        draggable
      // Allow dragging to dismiss
      />
    </>

  );
}
