import React, { useState } from 'react';
import { Tabs, Tab, Box, Typography } from '@mui/material';
import StaffForm from './StaffForm';
import StaffList from './StaffList';
import AttendanceMarking from '../Attendance/AttendanceMarking';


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

export const StaffTab = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const handleChange2 = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between"}}>
      <Tabs value={value} onChange={handleChange} aria-label="tabs example">
        <Tab style={{ fontSize: '1rem', fontWeight: '600', fontFamily: 'sans-serif' }} label="Staff List" />
        <Tab style={{ fontSize: '1rem', fontWeight: '600', fontFamily: 'sans-serif' }} label="Staff Form" />
        {/* <Tab style={{ fontSize: '1rem', fontWeight: '600', fontFamily: 'sans-serif',marginLeft:"auto" }} label="Attendance Marking" />
        <Tab style={{ fontSize: '1rem', fontWeight: '600', fontFamily: 'sans-serif' }} label="Attendance List" /> */}
      </Tabs>
      <Tabs value={value} onChange={handleChange2} aria-label="tabs example">
       
      </Tabs>

      </div>

      <TabPanel value={value} index={1}>
        {/* <Typography variant="h5">This is the content for Screen One</Typography> */}
        <StaffForm setValue={setValue} />
      </TabPanel>
      <TabPanel value={value} index={0}>
        {/* <Typography variant="h5">This is the content for Screen Two</Typography> */}
        <StaffList />
      </TabPanel>
      <TabPanel value={value} index={2}>
        {/* <Typography variant="h5">This is the content for Screen Two</Typography> */}
        <AttendanceMarking />
      </TabPanel>
      <TabPanel value={value} index={3}>
        {/* <Typography variant="h5">This is the content for Screen Two</Typography> */}
        <StaffList />
      </TabPanel>
    </div>
  );
}

