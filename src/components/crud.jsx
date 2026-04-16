import { useState } from "react";
import { Trash2, SquarePen, Plus } from "lucide-react";


import img1 from "../assets/ccb4cfa09b1eddecfc35aad30a53c084b51325cd.png"
import img2 from "../assets/d9c02bb419fee2708fac871587530887a399d070.png"
import img3 from "../assets/0d367eb271e5a4112fdd430ae406c02523641cb4.png"
import img4 from "../assets/69efe1510c692763ae2e411fe1c9608723d4b0b1.png"
import img5 from "../assets/440f4f831ed9ca0d112a86f5316f755a88ec0ef3.png"
import img6 from "../assets/9e7e66bdd1575db81464f4c9c52602aaf6fb761b.png"
import img7 from "../assets/aa28d52e51d5d8b52d95ddd1aa36c2c452718ed9.png"
import img8 from "../assets/9eaea3d90402437eed0e23da7df18f2cbb0c9760.png"
import img9 from "../assets/850d2c7a92fbd581ffced83fbdba20c534bc7993.png"
import img10 from "../assets/b2776c044f455653713a590883ef545452ff7ba9.png"
import img11 from "../assets/f4a11ed8331e6cc4db167b927c10a90af74f93ca.png"
import img12 from "../assets/e78f1ed2495b403c3ef27d9a207b97ea2fa7eb09.png"

export default function Crud() {
    const [products, setProducts] = useState([
        {
            id: 1,
            img: img1,
            title: "High-Back Bench",
            price: "$9,99"
        },
        {
            id: 2,
            img: img2,
            title: "Albany Table",
            price: "$79,99"
        },
        {
            id: 3,
            img: img3,
            title: "Accent Chair",
            price: "$25,99"
        },
        {
            id: 4,
            img: img4,
            title: "Wooden Table",
            price: "$45,99"
        },
        {
            id: 5,
            img: img5,
            title: "Dining Table",
            price: "$6,99"
        },
        {
            id: 6,
            img: img6,
            title: "Sofa Set",
            price: "$69,99"
        },
        {
            id: 7,
            img: img7,
            title: "Modern Bookshelf",
            price: "$8,99"
        },
        {
            id: 8,
            img: img8,
            title: "Emperor Bed",
            price: "$21,99"
        },
        {
            id: 9,
            img: img9,
            title: "Utopia Sofa",
            price: "$39,95"
        },
        {
            id: 10,
            img: img10,
            title: "Entertainment Center",
            price: "$29,98"
        },
        {
            id: 11,
            img: img11,
            title: "Albany Sectional",
            price: "$10,99"
        },
        {
            id: 12,
            img: img12,
            title: "Leather Sofa",
            price: "$9,99"
        }
    ]);


    const deleteProduct = (id) => {
        setProducts(products.filter((el) => el.id != id))
    }

    const [open, setOpen] = useState(false)

    const [img, setImage] = useState("")
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")

    const resetForm = () => {
    setImage("")
    setTitle("")
    setPrice("")
    setEditId(null)
}

    const addProduct = () => {
        let newProduct = {
            id: Date.now(),
            img: img,
            title: title,
            price: price
        }
        setProducts([...products, newProduct])
        setOpen(false)
        resetForm()
    }

    const [editId, setEditId] = useState(null)

    const editProduct = (item) => {
        setImage(item.img)
        setTitle(item.title)
        setPrice(item.price)
        setEditId(item.id)
        setOpen(true)
    }

    const updateProduct = () => {
        let updated = products.map((el) => {
            if (el.id === editId) {
                return {
                    ...el,
                    img: img,
                    title: title,
                    price: price
                }
            }
            return el
        })

        setProducts(updated)
        setOpen(false)
        setEditId(null)
    }

    return (
        <div className="bg-[#E9DBDB]">
            <dialog open={open} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-[50px_20px] rounded-3xl bg-white shadow-2xl lg:w-[400px] w-[300px] z-1">
                <div className="flex flex-col justify-center items-center gap-5">
                    <input className="border p-[8px_20px] outline-none w-[100%]" type="text" value={img} placeholder="Image..." onChange={(e) => setImage(e.target.value)} />
                    <input className="border p-[8px_20px] outline-none w-[100%]" type="text" value={title} placeholder="Title..." onChange={(e) => setTitle(e.target.value)} />
                    <input className="border p-[8px_20px] outline-none w-[100%]" type="text" value={price} placeholder="Price..." onChange={(e) => setPrice(e.target.value)} />
                    <div className="flex justify-center items-center gap-3 mt-4">
                        <button className="bg-red-500 text-white p-[5px_10px] w-20 rounded-2xl" onClick={() => setOpen(false)}>Cancel</button>
                        <button className="bg-blue-500 text-white p-[5px_10px] w-20 rounded-2xl" onClick={() => { if (editId === null) { addProduct() } else { updateProduct() } }}>Save</button>
                    </div>
                </div>
            </dialog>

            <div className="pt-10">
                <div onClick={() => setOpen(true)} className="bg-cyan-800 hover:bg-cyan-950 scale-100 hover:scale-105 transition-transform duration-500 text-white text-[16px] font-black flex items-center justify-center lg:ml-165 m-auto  gap-3 w-[200px] p-[10px] rounded-md ">
                    <Plus />
                    Add New Product
                </div>
            </div>

            <div className="max-w-[1300px] mx-auto lg:ml-50 py-10">
                <div className="lg:ml-0 ml-5 flex flex-wrap gap-[40px]">
                    {products.map((item) => (
                        <div key={item.id} className="w-[350px]">
                            <div><img className="w-[350px] h-[200px]" src={item.img} alt="" /></div>
                            <div className="flex flex-col gap-3 p-5 text-center">
                                <h1 className="text-[#00000061] text-[16px] font-[700]">{item.title}</h1>
                                <h3 className="text-[16px] font-[700]">{item.price}</h3>
                                <div className="flex justify-center items-center gap-5">
                                    <div className="bg-red-200 p-3 rounded-md hover:bg-red-300 scale-100 hover:scale-105 transition-transform duration-500">
                                        <Trash2 onClick={() => deleteProduct(item.id)} className="cursor-pointer text-red-500" />
                                    </div>
                                    <div className="bg-blue-200 p-3 rounded-md hover:bg-blue-300 scale-100 hover:scale-105 transition-transform duration-500">
                                        <SquarePen onClick={() => editProduct(item)} className="cursor-pointer text-blue-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
