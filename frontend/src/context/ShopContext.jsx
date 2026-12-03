
import React, { createContext, useContext, useEffect, useState } from 'react'
import { authDataContext } from './AuthContext'
import axios from 'axios'
import { userDataContext } from './UserContext'

export const shopDataContext = createContext()

function ShopContext({ children }) {

    const [products, setProducts] = useState([])
    const { serverUrl } = useContext(authDataContext)
    const { userData } = useContext(userDataContext)

    const [search, setSearch] = useState('')
    const [cartItem, setCartItem] = useState({})
    const [showSearch, setShowSearch] = useState(false)

    const currency = "₹"
    const delivery_fee = 40

    // Fetch Products
    const getProducts = async () => {
        try {
            const result = await axios.get(serverUrl + "/api/product/list")

            console.log("Products API Response:", result.data)

            const responseData = result.data

            const productList = Array.isArray(responseData)
                ? responseData
                : Array.isArray(responseData.products)
                    ? responseData.products
                    : Array.isArray(responseData.data)
                        ? responseData.data
                        : []

            setProducts(productList)

            if (productList.length === 0) {
                console.log("No products found in API response.")
            }

        } catch (error) {
            console.log("Products Fetch Error:", error)
            setProducts([])
        }
    }

    // Add To Cart
    const addtoCart = async (itemId, size) => {

        if (!size) {
            console.log("Select product size")
            return
        }

        let cartData = structuredClone(cartItem)

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1
            } else {
                cartData[itemId][size] = 1
            }
        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        setCartItem(cartData)

        if (userData) {
            try {
                const result = await axios.post(
                    serverUrl + '/api/cart/add',
                    { itemId, size },
                    { withCredentials: true }
                )

                console.log(result.data)

            } catch (error) {
                console.log(error)
            }
        }
    }

    // Get User Cart
    const getUserCart = async () => {
        try {
            const result = await axios.post(
                serverUrl + "/api/cart/get",
                {},
                { withCredentials: true }
            )

            setCartItem(result.data)

        } catch (error) {
            console.log("User Cart Error:", error)
        }
    }

    // Cart Count
    const getCartCount = () => {
        let totalCount = 0

        for (const items in cartItem) {
            for (const item in cartItem[items]) {
                try {
                    if (cartItem[items][item] > 0) {
                        totalCount += cartItem[items][item]
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        }

        return totalCount
    }

    // Cart Amount
    const getCartAmount = () => {
        let totalAmount = 0

        for (const items in cartItem) {
            const itemInfo = products.find(
                (product) => product._id === items
            )

            for (const item in cartItem[items]) {
                try {
                    if (cartItem[items][item] > 0 && itemInfo) {
                        totalAmount += itemInfo.price * cartItem[items][item]
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        }

        return totalAmount
    }

    // Update Cart Quantity
    const updateQuantity = async (itemId, size, quantity) => {

        let cartData = structuredClone(cartItem)

        if (!cartData[itemId]) return

        cartData[itemId][size] = quantity
        setCartItem(cartData)

        if (userData) {
            try {
                await axios.post(
                    serverUrl + "/api/cart/update",
                    { itemId, size, quantity },
                    { withCredentials: true }
                )

            } catch (error) {
                console.log(error)
            }
        }
    }

    // Fetch Products
    useEffect(() => {
        getProducts()
    }, [serverUrl])

    // Fetch Cart Only For Logged In User
    useEffect(() => {
        if (userData) {
            getUserCart()
        }
    }, [userData, serverUrl])

    const value = {
        products,
        currency,
        delivery_fee,
        getProducts,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        cartItem,
        addtoCart,
        getCartCount,
        setCartItem,
        updateQuantity,
        getCartAmount
    }

    return (
        <shopDataContext.Provider value={value}>
            {children}
        </shopDataContext.Provider>
    )
}

export default ShopContext
