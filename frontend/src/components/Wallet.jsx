
import React, { useState } from 'react';
import {
  FaWallet,
  FaPlus,
  FaArrowDown,
  FaArrowUp
} from 'react-icons/fa';
import '../style/wallet.css'



const Wallet = () => {

  const [balance, setBalance] = useState(2500);
  const [amount, setAmount] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: 'Money Added',
      amount: 2000,
      type: 'Credit',
      date: '29 Dec 2026'
    },
    {
      id: 2,
      title: 'Order Payment',
      amount: 500,
      type: 'Debit',
      date: '28 Dec 2026'
    }
  ]);

 
  const handleAddMoney = () => {

    const money = Number(amount);

    if (!money || money <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setBalance(prev => prev + money);

    const newTransaction = {
      id: Date.now(),
      title: 'Money Added',
      amount: money,
      type: 'Credit',
      date: new Date().toLocaleDateString()
    };

    setTransactions(prev => [newTransaction, ...prev]);

    setAmount('');
    setShowModal(false);

  };

  return (

    <div className="wallet-page">

      {/* Header */}
      <div className="wallet-header">

        <h1>My Wallet</h1>

        <p>Manage your wallet balance and transactions</p>

      </div>

      {/* Wallet Card */}
      <div className="wallet-card">

        <div className="wallet-card-top">

          <FaWallet />

          <span>MyStore Wallet</span>

        </div>

        <p>Available Balance</p>

        <h1>₹{balance.toLocaleString('en-IN')}</h1>

        <button onClick={() => setShowModal(true)}>
          <FaPlus /> Add Money
        </button>

      </div>

      {/* Transactions */}
      <div className="transaction-section">

        <h2>Recent Transactions</h2>

        {transactions.length === 0 ? (

          <div className="empty-wallet">
            <FaWallet />
            <p>No transactions found</p>
          </div>

        ) : (

          transactions.map((item) => (

            <div className="transaction-card" key={item.id}>

              <div className="transaction-icon">

                {item.type === 'Credit' ? (
                  <FaArrowDown />
                ) : (
                  <FaArrowUp />
                )}

              </div>

              <div className="transaction-info">

                <h3>{item.title}</h3>

                <p>{item.date}</p>

              </div>

              <div className={`transaction-amount ${item.type.toLowerCase()}`}>

                {item.type === 'Credit' ? '+' : '-'}
                ₹{item.amount}

                <small>{item.type}</small>

              </div>

            </div>

          ))

        )}

      </div>

      {/* Add Money Modal */}
      {showModal && (

        <div className="wallet-modal">

          <div className="wallet-modal-content">

            <button
              className="wallet-close"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2>Add Money</h2>

            <p>Enter amount to add in your wallet</p>

            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button
              className="add-money-btn"
              onClick={handleAddMoney}
            >
              Add Money
            </button>

          </div>

        </div>

      )}

    </div>

  );

};

export default Wallet;
