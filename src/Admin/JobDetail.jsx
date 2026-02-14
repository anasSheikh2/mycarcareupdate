import React from 'react';
import { useParams } from 'react-router-dom';
import './JobDetail.css'; // Import CSS for styling

const JobDetail = () => {
    const { id } = useParams(); // Get the job card ID from the URL
    const [jobCard, setJobCard] = React.useState(null);

    React.useEffect(() => {
        const data = JSON.parse(localStorage.getItem('jobCardsData')) || [];
        const card = data.find(item => item.id === parseInt(id, 10)); // Find the card by ID
        setJobCard(card);
    }, [id]);

    if (!jobCard) return <p>Loading...</p>;

    return (
        <div className="job-detail-container">
            <h1>Job Card Detail</h1>
            <h2>Customer: {jobCard.customerName || 'Name not yet'}</h2>
            <p><strong>Mobile Number:</strong> {jobCard.custMobileNumber || 'Number not yet'}</p>
            <p><strong>Address:</strong> {jobCard.custAddress || 'Address not yet'}</p>
            
            <div className="section">
                <h3>Data:</h3>
                <ul>
                    {jobCard.data.map((item, idx) => (
                        <li key={idx}>
                            {item.name} - Manufacturer: {item.selectedManufacturer || 'N/A'}, Model: {item.selectedModel || 'N/A'}
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="section">
                <h3>Mechanics:</h3>
                <ul>
                    {jobCard.mechanics.map((mechanic, idx) => (
                        <li key={idx}>
                            ID: {mechanic.id}, Mechanic: {mechanic.mechanic || 'N/A'}, Work: {mechanic.work || 'N/A'}, Price: ${mechanic.price}
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="section">
                <h3>Parts:</h3>
                <ul>
                    {jobCard.parts.map((part, idx) => (
                        <li key={idx}>
                            ID: {part.id}, Part Name: {part.partName || 'N/A'}, Part Number: {part.partNumber || 'N/A'}, Qty: {part.qty}, Price: ${part.price}, Total Price: ${part.totalPrice}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default JobDetail;
