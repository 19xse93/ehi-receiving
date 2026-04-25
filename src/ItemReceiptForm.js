import React, { useState } from 'react';
import { db } from './firebase'; // Your firebase config
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const ItemReceiptForm = () => {
  const [purchaseID, setPurchaseID] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [items, setItems] = useState([{ sku: '', qty: '', condition: 'Perfect', remarks: '' }]);

  // Add a new item row to the form
  const handleAddItem = () => {
    setItems([...items, { sku: '', qty: '', condition: 'Perfect', remarks: '' }]);
  };

  // Handle changes for specific item rows
  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if any item is not "Perfect" to flag it for your notification
    const isFlagged = items.some(item => item.condition !== 'Perfect');

    try {
      await addDoc(collection(db, "item_receipts"), {
        purchaseID,
        receiverName,
        items,
        isFlagged,
        createdAt: serverTimestamp(),
      });
      alert("Receipt logged successfully!");
      // Reset form
      setItems([{ sku: '', qty: '', condition: 'Perfect', remarks: '' }]);
      setPurchaseID('');
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Item Receiving Log</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" 
            placeholder="PO Number (e.g. PO-2026-001)" 
            className="p-2 border rounded w-full focus:ring-2 focus:ring-blue-500"
            value={purchaseID}
            onChange={(e) => setPurchaseID(e.target.value)}
            required
          />
          <input 
            type="text" 
            placeholder="Receiver Name" 
            className="p-2 border rounded w-full"
            value={receiverName}
            onChange={(e) => setReceiverName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-4 mt-6">
          <h3 className="font-semibold text-gray-700">Items Received</h3>
          {items.map((item, index) => (
            <div key={index} className="p-4 border rounded-md bg-gray-50 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <input 
                  placeholder="SKU / Description" 
                  className="p-2 border rounded"
                  value={item.sku}
                  onChange={(e) => handleItemChange(index, 'sku', e.target.value)}
                  required
                />
                <input 
                  type="number" 
                  placeholder="Qty" 
                  className="p-2 border rounded"
                  value={item.qty}
                  onChange={(e) => handleItemChange(index, 'qty', e.target.value)}
                  required
                />
              </div>
              
              <div className="flex gap-4 items-center">
                <select 
                  className="p-2 border rounded bg-white text-sm"
                  value={item.condition}
                  onChange={(e) => handleItemChange(index, 'condition', e.target.value)}
                >
                  <option value="Perfect">✨ Perfect</option>
                  <option value="Damaged">❌ Damaged</option>
                  <option value="Incomplete">⚠️ Incomplete</option>
                  <option value="Wrong Item">🚫 Wrong Item</option>
                </select>
                <input 
                  placeholder="Remarks/Notes" 
                  className="p-2 border rounded flex-1 text-sm"
                  value={item.remarks}
                  onChange={(e) => handleItemChange(index, 'remarks', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>

        <button 
          type="button" 
          onClick={handleAddItem}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          + Add Another Item
        </button>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition"
        >
          Submit Receipt & Notify Admin
        </button>
      </form>
    </div>
  );
};

export default ItemReceiptForm;