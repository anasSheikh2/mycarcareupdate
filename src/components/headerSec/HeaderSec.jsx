import React, { useState } from 'react';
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
} from '@mui/material';
import './job.css';

const createData = (name, textInputValue) => {
  return { name, textInputValue, selectedManufacturer: '', selectedModel: '' };
};

const initialData = [createData('Row 1', '')];

const carsData = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'WagonR', 'Alto', 'Dzire', 'Ertiga', 'Grand Vitara', 'Fronx'],
  'Hyundai': ['Creta', 'i20', 'i10', 'Verna', 'Venue', 'Aura', 'Alcazar', 'Tucson'],
  'Tata Motors': ['Nexon', 'Harrier', 'Altroz', 'Tiago', 'Safari', 'Tigor', 'Punch', 'Avinya'],
  'Mahindra': ['XUV700', 'Thar', 'Scorpio N', 'Bolero Neo', 'Marazzo', 'KUV100', 'XUV400'],
  'Toyota': ['Innova Crysta', 'Fortuner', 'Glanza', 'Yaris', 'Urban Cruiser Hyryder', 'Camry', 'Hilux'],
  'Honda': ['City', 'Amaze', 'Jazz', 'WR-V', 'Civic', 'CR-V', 'Elevate'],
  'Kia': ['Seltos', 'Sonet', 'Carnival', 'EV6', 'Carens', 'Sportage'],
  'MG Motor': ['Hector', 'Gloster', 'Astor', 'ZS EV', 'Comet EV'],
};

const TAX_RATE = 0.07;

function ccyFormat(num) {
  return `${num.toFixed(2)}`;
}

function priceRow(unit, qty) {
  return unit * qty;
}

function createRow(partNumber, desc, unit, qty) {
  const price = priceRow(unit, qty);
  return { partNumber, desc, unit, qty, price };
}

function subtotal(items) {
  return items.map(({ price }) => price).reduce((sum, i) => sum + i, 0);
}

const initialRows = [createRow('', '', 0, 1), createRow('', '', 0, 1), createRow('', '', 0, 1)];

export default function JobCardForm() {
  const [data, setData] = useState(initialData);
  const [customerName, setCustomerName] = useState('');
  const [custMobileNumber, setCustMobileNumber] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [rows, setRows] = useState(initialRows);
  const [rows2, setRows2] = useState(initialRows);
  const [openRow, setOpenRow] = useState(null);
  const [newPartNumber, setNewPartNumber] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newUnit, setNewUnit] = useState(0);
  const [newQty, setNewQty] = useState(1);

  const handleManufacturerChange = (rowIndex, event) => {
    const newData = [...data];
    newData[rowIndex].selectedManufacturer = event.target.value;
    setData(newData);
  };

  const handleModelChange = (rowIndex, event) => {
    const newData = [...data];
    newData[rowIndex].selectedModel = event.target.value;
    setData(newData);
  };

  const handleTextInputChange = (rowIndex, event) => {
    const newData = [...data];
    newData[rowIndex].textInputValue = event.target.value;
    setData(newData);
  };

  const handleToggle = (index) => {
    setOpenRow(openRow === index ? null : index);
  };

  const handleAddRow = () => {
    const newRow = createRow(newPartNumber, newDesc, newUnit, newQty);
    setRows([...rows, newRow]);
    setNewPartNumber('');
    setNewDesc('');
    setNewUnit(0);
    setNewQty(1);
  };

  const handleAddRow2 = () => {
    const newRow = createRow(newPartNumber, newDesc, newUnit, newQty);
    setRows2([...rows2, newRow]);
    setNewPartNumber('');
    setNewDesc('');
    setNewUnit(0);
    setNewQty(1);
  };

  const handleInputChange = (index, field, value) => {
    const updatedRows = rows.map((row, i) => {
      if (i === index) {
        const updatedRow = { ...row, [field]: value };
        updatedRow.price = priceRow(updatedRow.unit, updatedRow.qty);
        return updatedRow;
      }
      return row;
    });
    setRows(updatedRows);
  };

  const handleInputChange2 = (index, field, value) => {
    const updatedRows = rows2.map((row, i) => {
      if (i === index) {
        const updatedRow = { ...row, [field]: value };
        updatedRow.price = priceRow(updatedRow.unit, updatedRow.qty);
        return updatedRow;
      }
      return row;
    });
    setRows2(updatedRows);
  };

  const handleNumberChange = (e, index, field) => {
    const value = parseFloat(e.target.value);
    handleInputChange(index, field, value);
  };

  const handleNumberChange2 = (e, index, field) => {
    const value = parseFloat(e.target.value);
    handleInputChange2(index, field, value);
  };

  const handleRemoveRow = (index) => {
    const updatedRows = rows.filter((row, i) => i !== index);
    setRows(updatedRows);
  };

  const handleRemoveRow2 = (index) => {
    const updatedRows = rows2.filter((row, i) => i !== index);
    setRows2(updatedRows);
  };

  const invoiceSubtotal = subtotal(rows);
  const invoiceTaxes = TAX_RATE * invoiceSubtotal;
  const invoiceTotal = invoiceTaxes + invoiceSubtotal;

  const invoiceSubtotal2 = subtotal(rows2);
  const invoiceTaxes2 = TAX_RATE * invoiceSubtotal2;
  const invoiceTotal2 = invoiceTaxes2 + invoiceSubtotal2;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow key={row.name}>
              <TableCell>
                <h6 className="textLabel">Customer Name</h6>
                <TextField
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
                <h6 className="textLabel">Vehicle Company</h6>
                <Select
                  value={row.selectedManufacturer}
                  onChange={(event) => handleManufacturerChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                >
                  {Object.keys(carsData).map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </Select>
                <h6 className="textLabel">Engine No</h6>
                <TextField
                  value={row.textInputValue}
                  onChange={(event) => handleTextInputChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
              </TableCell>
              <TableCell>
                <h6 className="textLabel">Mobile Number</h6>
                <TextField
                  value={custMobileNumber}
                  onChange={(event) => setCustMobileNumber(event.target.value)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
                <h6 className="textLabel">Vehicle Model</h6>
                <Select
                  value={row.selectedModel}
                  onChange={(event) => handleModelChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                  disabled={!row.selectedManufacturer}
                >
                  {row.selectedManufacturer &&
                    carsData[row.selectedManufacturer].map((model) => (
                      <MenuItem key={model} value={model}>
                        {model}
                      </MenuItem>
                    ))}
                </Select>
                <h6 className="textLabel">Chassis No</h6>
                <TextField
                  value={row.textInputValue}
                  onChange={(event) => handleTextInputChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
              </TableCell>
              <TableCell>
                <h6 className="textLabel">Address</h6>
                <TextField
                  value={custAddress}
                  onChange={(event) => setCustAddress(event.target.value)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
                <h6 className="textLabel">Reg Date</h6>
                <TextField
                  type="date"
                  value={row.textInputValue}
                  onChange={(event) => handleTextInputChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                  InputLabelProps={{ shrink: true }}
                />
                <h6 className="textLabel">KMs</h6>
                <TextField
                  value={row.textInputValue}
                  onChange={(event) => handleTextInputChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
              </TableCell>
              <TableCell>
                <h6 className="textLabel">Fuel Type</h6>
                <TextField
                  value={row.textInputValue}
                  onChange={(event) => handleTextInputChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
                <h6 className="textLabel">Reg Number</h6>
                <TextField
                  value={row.textInputValue}
                  onChange={(event) => handleTextInputChange(rowIndex, event)}
                  fullWidth
                  size="small"
                  margin="dense"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="section">
        <div className="section-header" onClick={() => handleToggle(1)}>
          <h2>1st Panel</h2>
        </div>
        {openRow === 1 && (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Part Number</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Unit Price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Total Price</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <TextField
                        value={row.partNumber}
                        onChange={(e) => handleInputChange(index, 'partNumber', e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        value={row.desc}
                        onChange={(e) => handleInputChange(index, 'desc', e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="number"
                        value={row.unit}
                        onChange={(e) => handleNumberChange(e, index, 'unit')}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="number"
                        value={row.qty}
                        onChange={(e) => handleNumberChange(e, index, 'qty')}
                      />
                    </TableCell>
                    <TableCell>{ccyFormat(row.price)}</TableCell>
                    <TableCell>
                      <Button onClick={() => handleRemoveRow(index)}>Remove</Button>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell>
                    <TextField
                      value={newPartNumber}
                      onChange={(e) => setNewPartNumber(e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={newUnit}
                      onChange={(e) => setNewUnit(parseFloat(e.target.value))}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={newQty}
                      onChange={(e) => setNewQty(parseFloat(e.target.value))}
                    />
                  </TableCell>
                  <TableCell />
                  <TableCell>
                    <Button onClick={handleAddRow}>Add</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={3} />
                  <TableCell colSpan={2}>Subtotal</TableCell>
                  <TableCell>{ccyFormat(invoiceSubtotal)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Tax</TableCell>
                  <TableCell>{`${(TAX_RATE * 100).toFixed(0)} %`}</TableCell>
                  <TableCell>{ccyFormat(invoiceTaxes)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell colSpan={2}>Total</TableCell>
                  <TableCell>{ccyFormat(invoiceTotal)}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </div>

      <div className="section">
        <div className="section-header" onClick={() => handleToggle(2)}>
          <h2>2nd Panel</h2>
        </div>
        {openRow === 2 && (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Part Number</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Unit Price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Total Price</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows2.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <TextField
                        value={row.partNumber}
                        onChange={(e) => handleInputChange2(index, 'partNumber', e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        value={row.desc}
                        onChange={(e) => handleInputChange2(index, 'desc', e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="number"
                        value={row.unit}
                        onChange={(e) => handleNumberChange2(e, index, 'unit')}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="number"
                        value={row.qty}
                        onChange={(e) => handleNumberChange2(e, index, 'qty')}
                      />
                    </TableCell>
                    <TableCell>{ccyFormat(row.price)}</TableCell>
                    <TableCell>
                      <Button onClick={() => handleRemoveRow2(index)}>Remove</Button>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell>
                    <TextField
                      value={newPartNumber}
                      onChange={(e) => setNewPartNumber(e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={newUnit}
                      onChange={(e) => setNewUnit(parseFloat(e.target.value))}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={newQty}
                      onChange={(e) => setNewQty(parseFloat(e.target.value))}
                    />
                  </TableCell>
                  <TableCell />
                  <TableCell>
                    <Button onClick={handleAddRow2}>Add</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={3} />
                  <TableCell colSpan={2}>Subtotal</TableCell>
                  <TableCell>{ccyFormat(invoiceSubtotal2)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Tax</TableCell>
                  <TableCell>{`${(TAX_RATE * 100).toFixed(0)} %`}</TableCell>
                  <TableCell>{ccyFormat(invoiceTaxes2)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell colSpan={2}>Total</TableCell>
                  <TableCell>{ccyFormat(invoiceTotal2)}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </div>
    </TableContainer>
  );
}
