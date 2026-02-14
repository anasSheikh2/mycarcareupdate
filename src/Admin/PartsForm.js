import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import DialogTitle from '@mui/material/DialogTitle';
import { useTheme } from '@mui/material/styles';
import { useUser } from '../Context/UserProvider';
import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from 'react';
import 'react-toastify/dist/ReactToastify.css';
const TAX_RATE = 0;

function ccyFormat(num) {
  return `${num.toFixed(2)}`;
}

function priceRow(qty, unit) {
  return qty * unit;
}

function createRow(partNumber, desc, qty, unit) {
  const price = priceRow(qty, unit);
  return { partNumber, desc, qty, unit, price, details: "Additional details about this item." };
}

function subtotal(items) {
  return items.map(({ price }) => price).reduce((sum, i) => sum + i, 0);
}

const initialRows = [
  createRow('', '', 0, 0),
  createRow('', '', 0, 0),
  createRow('', '', 0, 0),
];

export default function PartsForm({ setValue, dataFromChild }) {
  const [rows, setRows] = React.useState(initialRows);
  const [openRow, setOpenRow] = React.useState(null);
  const [newPartNumber, setNewPartNumber] = React.useState('');
  const [newDesc, setNewDesc] = React.useState('');
  const [newQty, setNewQty] = React.useState('');
  const [newUnit, setNewUnit] = React.useState('');
  const [isSpinner, setisSpinner] = React.useState(false);
  const [showPopup, setShowPopup] = React.useState(false);
  const [isEdit, setIsEdit] = React.useState(false);
  const { companyDetail } = useUser();
  const theme = useTheme();

  useEffect(() => {
    if (dataFromChild !== null) {
      console.log('dataFromChilddataFromChild',dataFromChild  )
      // Set rows based on the dataFromChild prop
      setIsEdit(true)
      setRows(prevRows => {
        const updatedRows = [...prevRows];
        updatedRows[0] = { 
          partNumber: dataFromChild.partNumber, 
          desc: dataFromChild.desc, 
          qty: dataFromChild.qty || 0, 
          unit: dataFromChild.unit || 0, 
          price: priceRow(dataFromChild.qty, dataFromChild.unit),
          details: "Additional details about this item."
        };
        return updatedRows;
      });
    }
  }, [dataFromChild]);
  
  

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleToggle = (index) => {
    setOpenRow(openRow === index ? null : index);
  };

  const handleAddRow = () => {
    const qty = parseFloat(newQty) || 0;
    const unit = parseFloat(newUnit) || 0;
    const newRow = createRow(newPartNumber, newDesc, qty, unit);
    setRows([...rows, newRow]);
    setNewPartNumber('');
    setNewDesc('');
    setNewQty('');
    setNewUnit('');
  };

  const handleInputChange = (index, field, value) => {
    const updatedRows = rows.map((row, i) => {
      if (i === index) {
        const updatedRow = { ...row, [field]: value };
        updatedRow.price = priceRow(updatedRow.qty, updatedRow.unit);
        return updatedRow;
      }
      return row;
    });
    setRows(updatedRows);
  };

  const handleNumberChange = (e, index, field) => {
    const value = e.target.value;
    handleInputChange(index, field, value);
  };


  const SubmitFinal = async () => {
    setShowPopup(false);
    setisSpinner(true);

    try {
      const res = await axios.get(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}parts/data.json`);
      const existPartsData = res.data ? [...res.data] : [];

      rows.forEach(item => {
        let partUpdated = false;


        
        existPartsData.forEach(entry => {
          entry.partsEntry.forEach(part => {
            if (part.partNumber === item.partNumber) {
              entry.LastEntryDate = new Date().toISOString();
              part.qty = Number(item.qty);
              part.unit = !isEdit
              ? Number(item.unit) + Number(part.unit)
              : Number(item.unit)
              part.price = priceRow(part.qty, part.unit);
              partUpdated = true;
            }
          });
        });

        if (!partUpdated) {
          existPartsData.push({
            LastEntryDate: new Date().toISOString(),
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

      await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}parts/data.json`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(existPartsData)
      });

      toast("Your parts entry saved");
      setisSpinner(false);
      setRows(initialRows);

      // Navigate to Parts List tab after saving
      setTimeout(() => {
        setValue(1);

      }, 1800);

    } catch (error) {
      console.error('Unable to post data', error);
      setisSpinner(false);
    }
  };

  // ...other code (submit button, form handling, etc.)


  const submit = async () => {

    const firstEntry = rows[0]

    if (firstEntry.partNumber === '' || firstEntry.qty === 0 || firstEntry.qty === '' ) {
      alert(`Please fill all field`);
    }
    else {
      setShowPopup(!showPopup)
    }




  }



  const invoiceSubtotal = subtotal(rows);
  const invoiceTaxes = TAX_RATE * invoiceSubtotal;
  const invoiceTotal = invoiceTaxes + invoiceSubtotal;
  const cellStyle = { fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1.1rem' };

  return (
    <React.Fragment>
      <Dialog
        fullScreen={fullScreen}
        open={showPopup}
        onClose={showPopup}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle style={cellStyle} id="responsive-dialog-title">
          {`Are you sure to save parts entry ?`}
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


      {isSpinner ?
        <div style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Box sx={{ display: "flex", justifyContent: "center", marginTop: "13%" }}>
            <CircularProgress size={40} />
          </Box>
        </div> :
        <TableContainer sx={{ backgroundColor: "#f0f8ff" }}  component={Paper}>

          <Table sx={{ minWidth: 700 }} aria-label="spanning table">
            <TableHead>
              <TableRow>
              <TableCell align="center" colSpan={8}>
                  <h3 style={{ fontWeight: "bold", fontFamily: 'sans-serif' }}>Parts Entry</h3>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell align="left" style={cellStyle}>Part Number</TableCell>
                <TableCell align="left" style={cellStyle}>Parts Name</TableCell>
                <TableCell align="left" style={cellStyle}>MRP</TableCell>
                <TableCell align="left" style={cellStyle}>Qty</TableCell>
                <TableCell align="right" style={cellStyle}>Total</TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <React.Fragment key={index}>
                  <TableRow>
                    <TableCell>
                      <TextField
                        value={row.partNumber}
                        onChange={(e) => handleInputChange(index, 'partNumber', e.target.value)}
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        value={row.desc}
                        onChange={(e) => handleInputChange(index, 'desc', e.target.value)}
                        InputProps={{
                          style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                        }}

                      />
                    </TableCell>
                    <TableCell align="">
                      <TextField
                        type="number"
                        value={row.qty}
                        onChange={(e) => handleNumberChange(e, index, 'qty')}
                        inputProps={{ min: 0, step: 1, style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 } }}

                      />
                    </TableCell>
                    <TableCell align="">
                      <TextField
                        type="number"
                        value={row.unit}
                        onChange={(e) => handleNumberChange(e, index, 'unit')}
                        inputProps={{ min: 0, step: 1, style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 } }}
                      />
                    </TableCell>
                    <TableCell style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }} align="right">{ccyFormat(row.price)}</TableCell>
                  </TableRow>
                  {openRow === index && (
                    <TableRow>
                      <TableCell style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }} colSpan={6}>{row.details}</TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))}
              <TableRow>
                <TableCell rowSpan={3} />
                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }} colSpan={3}>Subtotal</TableCell>
                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }} align="right">{ccyFormat(invoiceSubtotal)}</TableCell>
                <TableCell />
              </TableRow>
              <TableRow>
                <TableCell>Tax</TableCell>
                <TableCell align="right">{`${(TAX_RATE * 100).toFixed(0)} %`}</TableCell>
                <TableCell align="right">{ccyFormat(invoiceTaxes)}</TableCell>
                <TableCell />
              </TableRow>
              <TableRow>
                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }} colSpan={3}>Total</TableCell>
                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }} align="right">{ccyFormat(invoiceTotal)}</TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>

          <Button variant="contained" style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14, marginLeft: "2%", marginTop: '1%', marginBottom: '1%', fontWeight: "bold",backgroundColor:"#004d99" }} onClick={handleAddRow}>
            Add Row
          </Button>
          <Button variant="contained" style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14, marginLeft: "5%", width: "20%", marginTop: '1%', marginBottom: '1%', fontWeight: "bold",backgroundColor:"#004d99" }} onClick={submit}>
            Save Entry
          </Button>
        </TableContainer>}
      <ToastContainer
        position="top-center"  // Show toast at the top center
        autoClose={1500}       // Auto close after 2 seconds
        hideProgressBar={true} // Hide the progress bar
        closeOnClick           // Close on click
        pauseOnHover           // Pause on hover
        draggable
      // Allow dragging to dismiss
      />
    </React.Fragment>
  );
}
