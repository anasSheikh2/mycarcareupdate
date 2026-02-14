import React, { useEffect, useState } from 'react';
import { Tabs, Tab, Box, Typography, CircularProgress } from '@mui/material';
import PartsForm from './PartsForm';
import PartsList from './PartsList';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

export const PartsTab = () => {
  const [value, setValue] = useState(1);  // Controls the active tab
  const [dataFromChild, setDataFromChild] = useState(null);  // Stores the data sent from PartsList
  const [formKey, setFormKey] = useState(0);  // Key to force remount of PartsForm
  const [listKey, setListKey] = useState(0);  // Key to force remount of PartsList
  const [partsQty, setPartsQty] = useState(0);  // Key to force remount of PartsList
  const [partsPrice, setpartsPrize] = useState(0);  // Key to force remount of PartsList

  useEffect(() => {
    setDataFromChild(null)
  })

  const handleChange = (event, newValue) => {
    setValue(newValue);  // Switch between tabs

    // Force remount by updating the key when switching tabs
    if (newValue === 0) {
      setFormKey(prevKey => prevKey + 1);
    } else if (newValue === 1) {
      setListKey(prevKey => prevKey + 1);
    }
  };

  const handleChildData = (childData, totalQty, totalPrice) => {
    if (childData !== null) {

      setDataFromChild(childData);  // Set the data received from PartsList

      setValue(0);  // Switch to the "Parts Entry" tab
      setFormKey(prevKey => prevKey + 1);  // Force remount of PartsForm

    }
    else {
      setPartsQty(totalQty)
      setpartsPrize(totalPrice)
    }
  };



  return (
    <div>
      {/* Tabs container with sticky positioning */}
      <div style={{
        position: 'sticky',
        top: 0,  // Stick the tabs to the top of the viewport
        zIndex: 1000, // Ensure tabs stay above other elements
        backgroundColor: 'white' // Set background to avoid overlap with content when scrolling
      }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="tabs example"
        >
          <Tab
            style={{
              fontWeight: '600',
              fontFamily: 'sans-serif',
              fontSize: '0.9rem'
            }}
            label="Parts Entry"
          />
          <Tab
            style={{
              fontWeight: '600',
              fontFamily: 'sans-serif',
              fontSize: '0.9rem'
            }}
            label="Parts List"
          />

          {partsQty === 0 && partsPrice === 0 ? <CircularProgress sx={{marginLeft:"auto"}} size={25} />
            :
            <Typography
              style={{
                borderBottom: '2px solid black',  // Adjust thickness and color as needed
                marginLeft: "auto",
                fontSize: '1rem',
                fontWeight: '600',
                fontFamily: 'sans-serif'
              }}
              variant="h6"
              align="right"
            >
              Total Qty :  {partsQty} | Total Amount :  {partsPrice} ₹
            </Typography>

          }
        </Tabs>

      </div>

      {/* Tab panels that will scroll */}
      <TabPanel value={value} index={0}>
        <PartsForm key={formKey} dataFromChild={dataFromChild} setValue={setValue} activeTab={value} />
      </TabPanel>

      <TabPanel value={value} index={1}>
        <PartsList key={listKey} onSendData={handleChildData} />
      </TabPanel>

    </div>

  );
};
