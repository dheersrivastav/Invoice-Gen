import { useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useState } from 'react'
import api from '../client'
import Navbar from '../components/Navbar'


type Item = { product: string; rate: number; qty: number }

export default function AddProducts() {
    const [product, setProduct] = useState('')
    const [rate, setRate] = useState('')
    const [qty, setQty] = useState('')
    const [items, setItems] = useState<Item[]>([])
    const dispatch = useDispatch()

    const addItem = () => {
        if (!product || !rate || !qty) return
        setItems(prev => [...prev, { product, rate: Number(rate), qty: Number(qty) }])
        setProduct(''); setRate(''); setQty('')
    }

    const subTotal = items.reduce((a, b) => a + (b.qty * b.rate), 0)
    const gst = +(subTotal * 0.18).toFixed(2)
    const total = +(subTotal + gst).toFixed(2)

    const [isGenerating, setIsGenerating] = useState(false)

    const generate = async () => {
        if (!items.length) return
        const token = localStorage.getItem('token')
        if (!token) {
            alert('Please login first')
            return
        }
        try {
            setIsGenerating(true)
            const payload = {
                customerName: 'Person_name',
                customerEmail: 'example@email.com',
                items
            }
            const res = await api.post('/api/invoices', payload, { responseType: 'blob' })
            const blob: Blob = res.data
            const headerBuf = await blob.slice(0, 5).arrayBuffer()
            const headerText = new TextDecoder().decode(new Uint8Array(headerBuf))
            if (!headerText.startsWith('%PDF-')) {
                try {
                    const text = await blob.text()
                    const json = JSON.parse(text)
                    alert(json.error || 'Failed to generate invoice')
                } catch {
                    alert('Failed to generate invoice')
                }
                return
            }
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `invoice-${Date.now()}.pdf`
            a.click()
            window.URL.revokeObjectURL(url)
        } catch (err: any) {
            const msg = err?.response?.data ? 'Failed to generate invoice' : (err?.message || 'Failed to generate invoice')
            if (err?.response?.status === 401) alert('Session expired. Please login again')
            else alert(msg)
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen p-4 sm:p-6 md:p-10 bg-gradient-to-b from-[#0b0d12] to-[#0e141b]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(64,73,147,0.5),transparent_20%)] pointer-events-none" />

                <h1 className="text-2xl sm:text-4xl font-extrabold mb-2">Add Products</h1>
                <p className="text-white/60 mb-6 sm:mb-8 text-sm sm:text-base">This is basic login page which is used for levitation assignment purpose.</p>

                <div className="grid md:grid-cols-3 gap-3 sm:gap-4">
                    <div>
                        <label className="text-xs sm:text-sm text-white/70">Product Name</label>
                        <Input placeholder="Enter the product name" value={product} onChange={e => setProduct(e.target.value)} />
                    </div>
                    <div>
                        <label className="text-xs sm:text-sm text-white/70">Product Price</label>
                        <Input placeholder="Enter the price" value={rate} onChange={e => setRate(e.target.value.replace(/[^\d.]/g, ''))} />
                    </div>
                    <div>
                        <label className="text-xs sm:text-sm text-white/70">Quantity</label>
                        <Input placeholder="Enter the Qty" value={qty} onChange={e => setQty(e.target.value.replace(/[^\d]/g, ''))} />
                    </div>
                </div>
                <div className="mt-4 text-center">
                    <button className='bg-[#303030] text-[#CCF575] font-semibold px-5 sm:px-6 py-2 rounded-lg transition-all text-sm sm:text-base' onClick={addItem}>Add Product +</button>
                </div>


                <Card className="mt-6 sm:mt-8 overflow-x-auto  rounded-lg shadow">
                    <table className="w-full text-left min-w-[600px] border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-black text-sm font-semibold">
                                {/* <th className="py-3 px-4">Product name   </th> */}
                                <th className="py-3 px-4">
                                    <div className="flex items-center gap-3">
                                        <span>Product name</span>
                                        <svg
                                            width="13"
                                            height="15"
                                            viewBox="0 0 13 15"
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="text-black"
                                        >
                                            <path d="M5.526 3.61914L1.65907 7.56914C1.47444 7.75129 1.22715 7.85209 0.970464 7.84981C0.713781 7.84753 0.468243 7.74236 0.286734 7.55695C0.105225 7.37155 0.00226751 7.12073 3.70076e-05 6.85854C-0.0021935 6.59634 0.0964812 6.34374 0.274808 6.15514L5.81284 0.498136C5.90355 0.404951 6.01139 0.331002 6.13017 0.280541C6.24895 0.230079 6.37633 0.204102 6.50497 0.204102C6.63362 0.204102 6.76099 0.230079 6.87978 0.280541C6.99856 0.331002 7.1064 0.404951 7.19711 0.498136L12.7351 6.15514C12.9091 6.34459 13.004 6.59572 12.9999 6.85541C12.9957 7.11509 12.8929 7.36294 12.713 7.54653C12.5332 7.73011 12.2905 7.83502 12.0362 7.83905C11.782 7.84308 11.5362 7.74593 11.3509 7.56814L7.48394 3.61814V13.2041C7.48394 13.4694 7.3808 13.7237 7.19721 13.9112C7.01362 14.0988 6.76461 14.2041 6.50497 14.2041C6.24534 14.2041 5.99633 14.0988 5.81274 13.9112C5.62915 13.7237 5.526 13.4694 5.526 13.2041V3.61914Z" />
                                        </svg>
                                    </div>
                                </th>

                                <th className="px-4">Price</th>
                                <th className="px-4">
                                    <div className="flex items-center gap-3">
                                        <span>Quantity</span>
                                        <svg width="13" height="15" viewBox="0 0 13 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7.474 10.7891L11.3409 6.83907C11.5256 6.65691 11.7729 6.55611 12.0295 6.55839C12.2862 6.56067 12.5318 6.66584 12.7133 6.85125C12.8948 7.03666 12.9977 7.28747 13 7.54967C13.0022 7.81186 12.9035 8.06447 12.7252 8.25307L7.18716 13.9101C7.09645 14.0033 6.98861 14.0772 6.86983 14.1277C6.75105 14.1781 6.62367 14.2041 6.49503 14.2041C6.36638 14.2041 6.23901 14.1781 6.12022 14.1277C6.00144 14.0772 5.8936 14.0033 5.80289 13.9101L0.264861 8.25307C0.090942 8.06362 -0.0039982 7.81248 0.000130281 7.5528C0.00425876 7.29311 0.107132 7.04526 0.28698 6.86168C0.466829 6.67809 0.709544 6.57319 0.963769 6.56915C1.21799 6.56512 1.46378 6.66228 1.64912 6.84007L5.51606 10.7901L5.51606 1.20407C5.51606 0.938849 5.6192 0.684495 5.80279 0.496959C5.98638 0.309423 6.23539 0.204066 6.49503 0.204066C6.75467 0.204066 7.00367 0.309423 7.18726 0.496959C7.37086 0.684495 7.474 0.938849 7.474 1.20407L7.474 10.7891Z" fill="black" />
                                        </svg>

                                    </div>
                                </th>

                                <th className="px-4 text-right">Total Price</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-800">
                            {items.map((i, idx) => (
                                <tr key={idx} className="border-t  text-[#FFFFFF] border-gray-200">
                                    <td className="py-3 px-4 break-all italic">{`(${i.product}-${idx + 1})`}</td>
                                    <td className="px-4">INR {i.rate}</td>
                                    <td className="px-4">{i.qty}</td>
                                    <td className="px-4 text-right">INR {(i.qty * i.rate).toFixed(2)}</td>
                                </tr>
                            ))}
                            <tr className="border-t text-[#FFFFFF] border-gray-200">
                                <td colSpan={3} className="text-right pt-4 px-4 font-medium">Sub-Total</td>
                                <td className="text-right pt-4 px-4">INR {subTotal.toFixed(2)}</td>
                            </tr>
                            <tr className="border-t  text-[#FFFFFF] border-gray-200">
                                <td colSpan={3} className="text-right px-4 font-medium">Incl + GST 18%</td>
                                <td className="text-right px-4">INR {gst.toFixed(2)}</td>
                            </tr>
                        </tbody>
                    </table>
                </Card>

                <div className="mt-6 sm:mt-8 flex justify-center">
                    <Button
                        size="lg"
                        onClick={generate}
                        disabled={items.length === 0 || isGenerating}
                        className={isGenerating ? 'scale-[0.98] opacity-90 bg-[#303030] text-[#CCF575] font-semibold px-5 sm:px-6 py-2 rounded-lg transition-all text-sm sm:text-base' : 'bg-[#303030] text-[#CCF575] font-semibold px-5 sm:px-6 py-2 rounded-lg transition-all text-sm sm:text-base'}
                    >
                        {isGenerating ? 'Generating…' : 'Generate PDF Invoice'}
                    </Button>
                </div>
            </div>
        </>
    )
}
