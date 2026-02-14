import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

import {
    TextField,
    MenuItem,
    Button,
    Typography,
    Paper,
    Grid
} from '@mui/material';
import { useUser } from '../Context/UserProvider';
import { ToastContainer, toast } from 'react-toastify';

const TransactionForm = ({setValue}) => {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [receiverName, setReceiverName] = useState('');
    const [notes, setNotes] = useState('');
    const [machenicName, setMachenicName] = useState('');
    const [machenicList, setMechanicsList] = useState([]);
    const { companyDetail } = useUser();
    useEffect(() => {
        fetchMechanics()
    }, [])

    const fetchMechanics = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
            const data = await res.json();
            
            // Assuming data is an object with keys representing mechanics
            const mechanicsArray = Object.values(data || {}); // Converts object to array
            setMechanicsList(mechanicsArray);
        } catch (error) {
            console.error('Error fetching mechanics:', error);
        }
    }

    const categories = [
        'Spare',
        'Bodyshop',
        'Rent',
        'Workshop Mechanic',
        'Outside Mechanic',
        'Petrol Diesel',
        'Other'
    ];
    const machenics = [
        'Shahrukh',
        'Salman',
        'Minu',
        'Owesh',
        'Altaf',

    ];



    const handleSubmit = async (e) => {

        e.preventDefault();


        // API body parameters
        const transactionData = {
            amount: parseFloat(amount), // Ensure amount is a float
            category,
            receiverName,
            notes,
            machenicName,
            dateTime: new Date()
        };





        try {
            // Step 1: Fetch existing data from the single key
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}trans/data.json`);
            const existingData = await res.json() || [];

            // Step 2: Append new entry to the existing data
            existingData.push(transactionData);

            // Step 3: Store the updated data back under the same key
            const updateRes = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}trans/data.json`,
                {
                    method: "PUT",  // Use PUT to overwrite the data
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(existingData)  // Save the updated array
                });

            if (updateRes) {
                setAmount('')
                setNotes('')
                setCategory('')
                setMachenicName('')
                setReceiverName('')
                toast("Transaction Entry Saved");

                setTimeout(() => {
                    setValue(1);
                    
                  }, 1800);
            

            }
        } catch (error) {
        }
    };

    const cellStyle = { fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1rem'};




    return (
        <>
        <Paper elevation={3} style={{ padding: '20px', maxWidth: '800px', margin: '20px auto' }}>
            <Typography style={{fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1.3rem'}} variant="h5" align="center" gutterBottom>
                Transaction Form
            </Typography>
            <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                            variant="outlined"
                            InputLabelProps={{
                                shrink: true, 
                                style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 16, color: '#333' } // Custom label style
                              }}
                            InputProps={{
                                style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                              }}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            select
                            label="Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                            variant="outlined"
                            InputLabelProps={{
                                shrink: true, 
                                style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 16, color: '#333' } // Custom label style
                              }}                            InputProps={{
                                style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                              }}
                        >
                            <MenuItem value="">
                                <em>Select Category</em>
                            </MenuItem>
                            {categories.map((cat) => (
                                <MenuItem style={{...cellStyle,fontSize:'0.9rem',fontWeight:"500"}} key={cat} value={cat}>
                                    {cat}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                    {category === 'Workshop Mechanic' ?
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                select
                                label="Machenic Name"
                                value={machenicName}
                                onChange={(e) => setMachenicName(e.target.value)}
                                required
                                variant="outlined"
                                InputLabelProps={{
                                    shrink: true, 
                                    style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 16, color: '#333' } // Custom label style
                                  }}                                InputProps={{
                                    style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                                  }}
                            >
                                <MenuItem value="">
                                    <em>Select Machenic</em>
                                </MenuItem>
                                {machenicList.length > 0 ? 
    machenicList.map((mac) => (
        <MenuItem key={mac.id || mac.name} value={mac.name}> {/* Assuming each mechanic has an 'id' or unique 'name' */}
            {mac.name}
        </MenuItem>
    )) : null
}
                            </TextField>
                        </Grid> : null}
                    {category === 'Workshop Mechanic' ? null :
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Receiver Name"
                                type="text"
                                value={receiverName}
                                onChange={(e) => setReceiverName(e.target.value)}
                                required
                                variant="outlined"
                                InputLabelProps={{
                                    shrink: true, 
                                    style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 16, color: '#333' } // Custom label style
                                  }}                                InputProps={{
                                    style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                                  }}
                            />
                        </Grid>}

                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Notes"
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            variant="outlined"
                            multiline
                            rows={4}
                            InputLabelProps={{
                                shrink: true, 
                                style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 16, color: '#333' } // Custom label style
                              }}                            InputProps={{
                                style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                              }}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            style={{fontWeight: '600',fontFamily:'sans-serif',backgroundColor:"#004d99"}}

                        >
                            Save Entry
                        </Button>
                    </Grid>
                </Grid>
            </form>
    
        </Paper>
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
};

export default TransactionForm;
