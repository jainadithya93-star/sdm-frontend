import React from 'react'
import axios from 'axios'

export default function Components({ image, name, price, del }) {

    const obc = {
        backgroundColor: 'white',
        color: '#164e63',
        minHeight: '320px',
        width: '250px',
        border: '1px solid #e2e8f0',
        borderRadius: '15px',
        padding: '15px',
        textAlign: 'center',
        boxShadow: '0 5px 15px rgba(0,0,0,0.12)',
        boxSizing: 'border-box',
        transition: '0.3s'
    }

    const handledelete = async (idd) => {
        try {
            const del = await axios.delete(
                `http://localhost:5000/api/del/${idd}`
            )
            console.log(del)
            alert("Product deleted successfully")
            window.location.reload()

        } catch (error) {
            console.log(error)
            alert("Unable to delete product")
        }
    }

    return (
        <div style={obc}>

            <img
                src={image}
                alt={name}
                style={{
                    height: '160px',
                    width: '100%',
                    objectFit: 'contain',
                    borderRadius: '10px',
                    marginBottom: '10px',
                    backgroundColor: '#f8fafc'
                }}
            />

            <h2 style={{
                color: '#0e7490',
                fontSize: '21px',
                margin: '10px 0',
                fontWeight: 'bold'
            }}>
                {name}
            </h2>

            <h3 style={{
                color: '#15803d',
                fontSize: '19px',
                margin: '12px 0',
                fontWeight: 'bold'
            }}>
                ₹ {price}
            </h3>

            <button
                onClick={() => handledelete(del)}
                style={{
                    backgroundColor: '#dc2626',
                    color: 'white',
                    padding: '10px 25px',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginTop: '10px',
                    boxShadow: '0 3px 8px rgba(220,38,38,0.25)'
                }}
            >
                🗑 Delete
            </button>

        </div>
    )
}