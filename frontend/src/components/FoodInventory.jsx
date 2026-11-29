
import React, { useState } from 'react'
import axios from 'axios'

const allowedDomain = "https://jsonplaceholder.typicode.com"
const api = axios.create({ baseURL: allowedDomain })

// Domain whitelisting
api.interceptors.request.use(config => {
    if (new URL(config.url, config.baseURL).origin !== allowedDomain)
        throw new Error("Request to unallowed domain")
    return config
})

const FoodInventory = () => {
    const [food, setFood] = useState([])
    const [name, setName] = useState("")
    const [quantity, setQuantity] = useState("")
    const [editId, setEditId] = useState(null)

    // GET
    const getFood = async () => {
        try {
            const res = await api.get("/posts")
            setFood(res.data)
        } catch (err) { console.error(err) }
    }

    // POST
    const addFood = async () => {
        if (!name.trim() || !quantity.trim()) return
        try {
            const res = await api.post("/posts", { title: name, body: quantity })
            setFood([...food, res.data])
            setName(""); setQuantity("")
        } catch (err) { console.error(err) }
    }

    // PUT
    const updateFood = async () => {
        try {
            const res = await api.put(`/posts/${editId}`, { title: name, body: quantity })
            setFood(food.map(f => f.id === editId ? res.data : f))
            setName(""); setQuantity(""); setEditId(null)
        } catch (err) { console.error(err) }
    }

    // DELETE
    const deleteFood = async id => {
        try {
            await api.delete(`/posts/${id}`)
            setFood(food.filter(f => f.id !== id))
        } catch (err) { console.error(err) }
    }

    return (
        <div className="flex-1 min-h-screen bg-green-50 p-6">
            <h1 className="text-2xl font-bold text-green-700">Food Inventory</h1>

            <button onClick={getFood} className="mt-4 rounded bg-green-600 p-2 text-white">
                Get Food Items
            </button>

            <div className="my-4 flex flex-wrap gap-2">
                <input className="rounded border p-2" placeholder="Food name"
                    value={name} onChange={e => setName(e.target.value)} />
                <input className="rounded border p-2" placeholder="Quantity"
                    value={quantity} onChange={e => setQuantity(e.target.value)} />
                <button onClick={() => editId ? updateFood() : addFood()}
                    className="rounded bg-green-600 p-2 text-white">
                    {editId ? "Update Food" : "Add Food"}
                </button>
            </div>

            <h2 className="font-semibold text-green-700">Available Food Items</h2>
            <ul className="mt-3 space-y-2">
                {food.map(f => (
                    <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 rounded bg-white p-3 shadow">
                        <span>{f.title} - {f.body}</span>
                        <div className="flex gap-2">
                            <button onClick={() => {
                                setName(f.title); setQuantity(f.body); setEditId(f.id)
                            }} className="rounded bg-blue-500 px-3 py-1 text-white">Edit</button>
                            <button onClick={() => deleteFood(f.id)}
                                className="rounded bg-red-500 px-3 py-1 text-white">Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default FoodInventory
