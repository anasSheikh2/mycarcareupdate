import React from 'react';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, child } from 'firebase/database';
import { useUser } from '../Context/UserProvider';
import Button from '@mui/material/Button';
import BackupIcon from '@mui/icons-material/Backup';
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    databaseURL: "https://mycarcare-8ab01-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const BackupButton = () => {
    const { companyDetail } = useUser();

    const handleBackup = async () => {
        try {
            const dbRef = ref(database);
            const categories = [
                `${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}Staff`,
                `${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList`,
                `${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}parts`,
                `${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}trans`,
            ];

            const dataPromises = categories.map(async (category) => {
                const snapshot = await get(child(dbRef, category));
                return { [category]: snapshot.val() };
            });

            const allData = await Promise.all(dataPromises);
            const backupData = Object.assign({}, ...allData);

            // Convert data to JSON and create a blob
            const json = JSON.stringify(backupData, null, 2);
            const blob = new Blob([json], { type: 'application/json' });
            alert('Your Backup Saved Successfully')

            // Create a link to download the file
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}${new Date}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error backing up data:", error);
        }
    };

    return (
        <Button
            variant="contained"
            color="primary"
            startIcon={<BackupIcon />}
            onClick={handleBackup}
            style={{width:"45%",marginTop:"5%",fontWeight: '600',fontFamily:'sans-serif',backgroundColor:"#004d99"}}

        >
            Backup
        </Button>
    );
};

export default BackupButton;