import React, { useState } from 'react';
import { AppBar, Tabs, Tab, Typography, Box } from '@mui/material';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';

const TransactionTabs = () => {
    const [value, setValue] = useState(0);
    
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: '100%', bgcolor: 'background.paper' }}>
            <AppBar position="static" style={{ backgroundColor: '#004d99' }}>
                <Tabs 
                    value={value} 
                    onChange={handleChange} 
                    variant="fullWidth" 
                    textColor="inherit" 
                    indicatorColor="secondary"
                    sx={{ '& .MuiTab-root': { minWidth: 120, padding: '12px 0' } }}  // Custom tab padding
                >
                    <Tab 
                        label="Transaction Form" 
                        sx={{ 
                            fontWeight: value === 0 ? 'bold' : 'normal', 
                            '&:hover': { backgroundColor: '#33a0ff', color: '#fff' } // Hover effect
                        }} 
                        style={{fontWeight: '600', fontFamily: 'sans-serif', fontSize: '0.9rem'}}
                    />
                    <Tab 
                        label="Transaction List" 
                        sx={{ 
                            fontWeight: value === 1 ? 'bold' : 'normal', 
                            '&:hover': { backgroundColor: '#33a0ff', color: '#fff' } // Hover effect
                        }} 
                        style={{fontWeight: '600', fontFamily: 'sans-serif', fontSize: '0.9rem'}}

                    />
                </Tabs>
            </AppBar>
            {/* Content under tabs */}
            {value === 0 && <TransactionForm setValue={setValue} />}
            {value === 1 && <TransactionList />}
        </Box>
    );
};

export default TransactionTabs;
