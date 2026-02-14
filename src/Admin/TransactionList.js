import React, { useEffect, useState } from 'react';
import {
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
} from '@mui/material';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useUser } from '../Context/UserProvider';
import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
const categories = [
    'Spare',
    'Bodyshop',
    'Rent',
    'Workshop Mechanic',
    'Outside Mechanic',
    'Petrol Diesel',
    'Other',
];


const TransactionList = () => {
    const [transactions, setTransactions] = useState([]);
    const [inTime, setInTime] = useState(null); // Initially set to null
    const [toTime, setToTime] = useState(null); // Initially set to null
    const [selectedCategory, setSelectedCategory] = useState(''); // State for selected category
    const [selectedMechanic, setSelectedMechanic] = useState(''); // State for selected mechanic
    const [machenicList, setMechanicsList] = useState([]);

    const { companyDetail } = useUser();

    useEffect(() => {
        fetchMechanics()
        fetchTransactions();
    }, [companyDetail]);


    const fetchTransactions = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}trans/data.json`);
            const data = await res.json();
            const transactionsArray = Object.values(data || {});
            setTransactions(transactionsArray.reverse());
        } catch (error) {
            console.error("Error fetching transactions:", error);
        }
    };

    const fetchMechanics = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
            const data = await res.json();

            // Assuming data is an object with keys representing mechanics
            const mechanicsArray = Object.values(data || {}); // Converts object to array
            console.log('mechanicsArray', mechanicsArray)
            setMechanicsList(mechanicsArray);
        } catch (error) {
            console.error('Error fetching mechanics:', error);
        }
    }

    // Check if any transaction has a non-empty mechanic name
    const showMechanicName = transactions.some(transaction => transaction.machenicName !== "");

    // Filter transactions based on the date range, selected category, and selected mechanic
  // Extend dayjs with the plugins
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

const filteredTransactions = transactions.filter(transaction => {
    const transactionDate = dayjs(transaction.dateTime).startOf('day'); // Set time to the start of the day

    const inTimeValid = inTime ? dayjs(inTime).startOf('day').isSameOrBefore(transactionDate) : true;
    const toTimeValid = toTime ? dayjs(toTime).endOf('day').isSameOrAfter(transactionDate) : true;
    
    const categoryValid = selectedCategory ? transaction.category === selectedCategory : true;
    const mechanicValid = selectedMechanic ? transaction.machenicName === selectedMechanic : true;

    return inTimeValid && toTimeValid && categoryValid && mechanicValid;
});
    
    // Calculate total amount of filtered transactions
    const totalAmount = filteredTransactions.reduce((total, transaction) => total + (transaction.amount || 0), 0);
    const cellStyle = { fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1.1rem' };

    return (
        <Paper elevation={3} style={{ padding: '20px', maxWidth: '100%', margin: '5px auto', backgroundColor: "#f0f8ff" }}>
            <Typography style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1.3rem' }} align="center" gutterBottom>
                Transaction List
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <DateTimePicker
                        label="From Date"
                        value={inTime}
                        onChange={(newValue) => setInTime(newValue)}
                        renderInput={(params) => <TextField {...params} />}

                    />
                    <DateTimePicker
                        label="To Date"
                        value={toTime}
                        onChange={(newValue) => setToTime(newValue)}
                        renderInput={(params) => <TextField {...params} />}
                    

                    />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <FormControl fullWidth variant="outlined" style={{ marginBottom: '5px', marginRight: '5%' }}>
                        <InputLabel  style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: '0.8rem', color: '#333' }} id="category-select-label">Category</InputLabel>
                        <Select
                            labelId="category-select-label"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            label="Category"
                            style={{ ...cellStyle, fontSize: '0.8rem' }}                  >
                            <MenuItem value="">
                                <em>All</em>
                            </MenuItem>
                            {categories.map((category) => (
                                <MenuItem key={category} value={category}>
                                    {category}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl fullWidth variant="outlined" style={{ marginBottom: '20px' }}>
                        <InputLabel   style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: '0.8rem', color: '#333' }} id="mechanic-select-label">Mechanic Name</InputLabel>
                        <Select
                            labelId="mechanic-select-label"
                            value={selectedMechanic}
                            onChange={(e) => setSelectedMechanic(e.target.value)}
                            label="Mechanic Name"
                            style={{ ...cellStyle, fontSize: '0.9rem' }}
                            
                        >
                            <MenuItem value="">
                                <em>All</em>
                            </MenuItem>
                            {machenicList.map((mechanic) => (
                                <MenuItem key={mechanic} value={mechanic.name}>
                                    {mechanic.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                </div>

            </LocalizationProvider>
            <Typography style={cellStyle} variant="h6" align="right" >
                Total Amount: {totalAmount.toFixed(2)} {/* Display total amount */}
            </Typography>
            <TableContainer style={{ width: '100%' }}>
                <Table>
                    <TableHead style={{ borderWidth: 0.5, borderColor: "lightgray", backgroundColor: "lightgray" }}>
                        <TableRow>
                            <TableCell style={cellStyle}>Amount</TableCell>
                            <TableCell style={cellStyle}>Category</TableCell>
                            <TableCell style={cellStyle}>Receiver Name</TableCell>
                            <TableCell style={cellStyle}>Notes</TableCell>
                            <TableCell style={cellStyle}>Date</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredTransactions.map((item, index) => (
                            <TableRow style={{ backgroundColor: "#FFFAF0" }} key={index}>
                                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{item.amount}</TableCell>
                                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{item.category}</TableCell>
                                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{showMechanicName ? item.machenicName : item.receiverName}</TableCell>
                                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{item.notes}</TableCell>
                                <TableCell style={{ ...cellStyle, fontSize: '0.9rem' }}>{new Date(item.dateTime).toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default TransactionList;
