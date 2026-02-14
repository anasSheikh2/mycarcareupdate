import React, { useState, useEffect } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Box, TextField, CircularProgress, Button, Typography } from '@mui/material';
import { useUser } from '../Context/UserProvider';
import BorderColorTwoTone from '@mui/icons-material/BorderColorTwoTone';
import Deletebutton from '@mui/icons-material/DeleteOutlineOutlined';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

export default function PartsList({ onSendData}) {
  const [getParts, setGetParts] = useState([]);
  const [isSpinner, setIsSpinner] = useState(true);
  const [noData, setNoData] = useState(false);
  const [filteredParts, setFilteredParts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const { companyDetail } = useUser();
  const [showPopup, setShowPopup] = React.useState(false);
  const [deleteItem, setDeleteItem] = React.useState('');
  const theme = useTheme();

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    getFun();
  }, []);

  useEffect(() => {
    filterParts();
    onSendData(null ,totalQty,totalPrice );

  }, [getParts, searchTerm, fromDate, toDate]);

  const getFun = async () => {
    setIsSpinner(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}parts/data.json`);
      const data = await res.json();
      if (data) {
        setGetParts(data.reverse());
        setNoData(false);
      } else {
        setNoData(true);
      }
    } catch (error) {
      console.error('Unable to fetch data', error);
      setNoData(true);
    } finally {
      setIsSpinner(false);
    }
  };

  const filterParts = () => {
    const filtered = getParts.filter(entry =>
      entry.partsEntry.some(part => {
        const matchesSearch = part.partNumber !== undefined ?  part.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) : 0 ||
        part.desc !== undefined ?   part.desc.toLowerCase().includes(searchTerm.toLowerCase()) : '';

        // Parse the LastEntryDate string into a Date object and set time to midnight for comparison
        const entryDate = new Date(entry.LastEntryDate);
        const entryDateOnly = new Date(entryDate.getFullYear(), entryDate.getMonth(), entryDate.getDate());

        // Parse fromDate and toDate. Set fromDate time to 00:00:00 and toDate time to 23:59:59
        const fromDateOnly = fromDate ? new Date(new Date(fromDate).setHours(0, 0, 0, 0)) : null;
        const toDateOnly = toDate ? new Date(new Date(toDate).setHours(23, 59, 59, 999)) : null;

        // Compare dates only
        const matchesFromDate = fromDateOnly ? fromDateOnly <= entryDateOnly : true;
        const matchesToDate = toDateOnly ? entryDateOnly <= toDateOnly : true;

        return matchesSearch && matchesFromDate && matchesToDate;
      })
    );

    setFilteredParts(filtered);
    setNoData(filtered.length === 0);
  };
  const handleEditItem = (edtItem) => {
    onSendData(edtItem ,totalQty,totalPrice );
    console.log('edtItem', edtItem);

    // Re-fetch the data to refresh the component
  };

  const handleDeleteItem = (itemNo) => {
    console.log('handleDeleteItem', itemNo)
    setDeleteItem(itemNo)
    setShowPopup(true)
  }
  const SubmitFinal = async () => {
    setShowPopup(false);

    try {
      const res = await axios.get(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}parts/data.json`);
      const existPartsData = res.data ? [...res.data] : [];
      console.log('existPartsData', existPartsData)

      const finalItemDelete = existPartsData.map(parts => {
        return {
          ...parts,
          partsEntry: parts.partsEntry.filter(item => item.partNumber !== deleteItem) // Filter out the part with the matching partNumber
        };
      }).filter(parts => parts.partsEntry.length > 0);

      console.log('finalItemDelete', deleteItem, finalItemDelete)
      await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}parts/data.json`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(finalItemDelete)
      });

      toast(`Parts No ${deleteItem} Deleted`);
      getFun();

      // Navigate to Parts List tab after saving


    } catch (error) {
      console.error('Unable to post data', error);
    }
  };

  const inTimeFun = (timeDate) => {
    const date = new Date(timeDate);
    const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: true };
    const timeString = date.toLocaleTimeString('en-US', optionsTime);
    const optionsDate = { day: '2-digit', month: 'short', year: 'numeric' };
    const dateString = date.toLocaleDateString('en-GB', optionsDate);
    return `${timeString} ${dateString}`;
  };
  const totalQty = filteredParts.reduce((sum, entry) =>
    sum + entry.partsEntry.reduce((subSum, part) => subSum + Number(part.unit), 0), 0);


  const totalPrice = filteredParts.reduce((sum, entry) =>
    sum + entry.partsEntry.reduce((subSum, part) => subSum + Number(part.price !== undefined ? part.price : 0), 0), 0);
  useEffect(() => {
    onSendData(null, totalQty, totalPrice);
}, [onSendData, totalQty, totalPrice]);
  const cellStyle = { fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1rem' };

  return (

    <React.Fragment>
      <Dialog
        fullScreen={fullScreen}
        open={showPopup}
        onClose={showPopup}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle style={cellStyle} id="responsive-dialog-title">
          {`Are you sure to delete parts no ${deleteItem} item ?`}
        </DialogTitle>
        <DialogContent>

        </DialogContent>
        <DialogActions>
          <Button style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }} autoFocus onClick={SubmitFinal}>
            Yes
          </Button>
          <Button style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }} onClick={() => { setShowPopup(!showPopup) }} autoFocus>
            No
          </Button>
        </DialogActions>
      </Dialog>


      {isSpinner ? (
        <Box sx={{ display: "flex", justifyContent: "center", marginTop: "13%" }}>
          <CircularProgress size={40} />
        </Box>
      )
        : (
          <TableContainer sx={{ backgroundColor: "#f0f8ff", maxHeight: '500px', overflowY: 'auto', display: 'block' }} component={Paper}>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1, marginTop: 1 }}>
              <TextField
                variant="outlined"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ marginRight: 2, width: '30%', height: 5 }}

                fullWidth
                style={{ width: "40%" }}
                InputProps={{
                  style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                }}
                size="small"
                placeholder='Search by Part Number or Name'
                margin="dense"
                className="custom-text-field"

              />
              <TextField
                label="From Date"

                type="date"
                variant="outlined"
                InputLabelProps={{
                  shrink: true,
                  style: {
                    fontWeight: '600', // Custom label font weight
                    fontFamily: 'sans-serif', // Custom font family
                    fontSize: 14, // Custom label font size
                    color: '#005fb3', // Custom label color
                  }
                }} value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                sx={{ marginRight: 2, width: '30%', height: 5 }}

                fullWidth
                style={{ width: "20%" }}
                InputProps={{
                  style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                }}
                size="small"
                placeholder='Search by Part Number or Name'
                margin="dense"
                className="custom-text-field"

              />
              <TextField
                label="To Date"
                type="date"
                variant="outlined"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                // sx={{ marginRight: 2, width: '30%', height: 5 }}
                InputLabelProps={{
                  shrink: true,
                  style: {
                    fontWeight: '600', // Custom label font weight
                    fontFamily: 'sans-serif', // Custom font family
                    fontSize: 14, // Custom label font size
                    color: '#005fb3', // Custom label color
                  }
                }}
                fullWidth
                style={{ width: "20%" }}
                InputProps={{
                  style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                }}
                size="small"
                placeholder='Search by Part Number or Name'
                margin="dense"
                className="custom-text-field" />
            </Box>
            {noData ?
              <Box sx={{ display: "flex", justifyContent: "center", marginTop: "10%", alignItems: "center" }}>
                <h3>No Parts Found</h3>
              </Box>
              :
              <Table     >
                <TableHead>
                  <TableRow style={{ backgroundColor: "#D8D8D8" }}>
                    <TableCell style={cellStyle}>No.</TableCell>
                    <TableCell style={cellStyle}>Part Number</TableCell>
                    <TableCell style={cellStyle}>Parts Name</TableCell>
                    <TableCell style={cellStyle}>MRP</TableCell>
                    <TableCell style={cellStyle}>Qty</TableCell>
                    <TableCell style={cellStyle}>Total Price</TableCell>
                    <TableCell style={cellStyle}>Last Entry Date</TableCell>
                    <TableCell style={cellStyle}>Edit</TableCell>
                    <TableCell style={cellStyle}>Delete</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredParts.map((entry, index) =>
                    entry.partsEntry.map((part, i) => (
                      part.partNumber !== '' ? (
                        <TableRow key={`${index}-${i}`} style={{ backgroundColor: part.unit === 0 ? '#ffccb3' : '' }}>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{index + 1}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{part.partNumber}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{part.desc === '' ? part.partNumber : part.desc}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{part.qty}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{part.unit}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{(part.qty * part.unit)}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{inTimeFun(entry.LastEntryDate)}</TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>
                            <BorderColorTwoTone
                              onClick={() => handleEditItem(part)}
                              style={{
                                fontSize: 23,
                                color: "#0088ff",
                              }}
                            />


                          </TableCell>
                          <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>

                            <Deletebutton
                              onClick={() => handleDeleteItem(part.partNumber)}
                              style={{
                                fontSize: 23,
                                color: "red",
                              }}
                            />


                          </TableCell>
                        </TableRow>
                      ) : null
                    ))
                  )}

                </TableBody>
              </Table>}
          </TableContainer>
        )}

    </React.Fragment>
  );
}
