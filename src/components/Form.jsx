import React, { useEffect, useState } from 'react'
import Components from './Components'
import axios from 'axios'

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pimage: '',
        pprice: 0
    })

    const [products, setProduct] = useState([])

    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handlesubmit = async () => {
        try {
            const res = await axios.post(
                "http://localhost:5000/api/add", data
            )
            console.log(res)
            alert("Data added")
            setData({ pname: '', pimage: '', pprice: 0 })
            fetchdata()
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchdata = async () => {
        try {
            const dt = await axios.get(
                "http://localhost:5000/api/ret"
            )
            setProduct(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchdata()
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #e0f2fe, #f0fdfa)',
            padding: '40px 20px',
            fontFamily: 'Arial, sans-serif'
        }}>

            <h1 style={{
                textAlign: 'center',
                color: '#164e63',
                fontSize: '32px',
                marginBottom: '30px'
            }}>
                Product Management System
            </h1>

            {/* Product Form */}

            <div style={{
                maxWidth: '450px',
                margin: 'auto',
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.12)'
            }}>

                <h2 style={{
                    textAlign: 'center',
                    color: '#0e7490',
                    marginBottom: '25px'
                }}>
                    Add New Product
                </h2>

                <label style={{
                    display: 'block',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    color: '#334155'
                }}>
                    Product Name:
                </label>

                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handlechange}
                    value={data.pname}
                    style={{
                        width: '100%',
                        padding: '12px',
                        marginBottom: '18px',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        boxSizing: 'border-box',
                        fontSize: '15px',
                        outline: 'none'
                    }}
                />

                <label style={{
                    display: 'block',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    color: '#334155'
                }}>
                    Product Image URL:
                </label>

                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handlechange}
                    value={data.pimage}
                    style={{
                        width: '100%',
                        padding: '12px',
                        marginBottom: '18px',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        boxSizing: 'border-box',
                        fontSize: '15px',
                        outline: 'none'
                    }}
                />

                <label style={{
                    display: 'block',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    color: '#334155'
                }}>
                    Product Price:
                </label>

                <input
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handlechange}
                    value={data.pprice}
                    style={{
                        width: '100%',
                        padding: '12px',
                        marginBottom: '25px',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        boxSizing: 'border-box',
                        fontSize: '15px',
                        outline: 'none'
                    }}
                />

                <button
                    onClick={handlesubmit}
                    style={{
                        width: '100%',
                        padding: '13px',
                        background: 'linear-gradient(90deg, #0891b2, #0f766e)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '17px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 4px 10px rgba(8,145,178,0.25)'
                    }}
                >
                    + Add Product
                </button>

            </div>

            {/* Display Products */}

            <h2 style={{
                textAlign: 'center',
                color: '#164e63',
                marginTop: '45px',
                marginBottom: '25px'
            }}>
                Available Products
            </h2>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '25px',
                padding: '10px'
            }}>

                {products.map((prod, idx) => (
                    <div key={prod._id || idx} style={{
                        backgroundColor: 'white',
                        padding: '15px',
                        borderRadius: '12px',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.10)',
                        transition: '0.3s',
                        width: '250px',
                        textAlign: 'center'
                    }}>
                        <Components
                            image={prod.pimage}
                            name={prod.pname}
                            price={prod.pprice}
                            del={prod._id}
                        />
                    </div>
                ))}

            </div>

        </div>
    )
}