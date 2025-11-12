import { Search } from "lucide-react";

export default function ProductsPage() {
    return (
        <div className="flex flex-1 flex-col gap-8 w-full min-h-full bg-[#f1f1f1] px-10 py-6">
            <h1 className="text-3xl font-bold">Products</h1>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                <div className="bg-white shadow px-6 py-8 rounded-2xl text-center">
                    <h2 className="text-xl font-semibold mb-2">Total Products</h2>
                    <p className="text-3xl">150</p>
                </div>
                <div className="bg-white shadow px-6 py-8 rounded-2xl text-center">
                    <h2 className="text-xl font-semibold mb-2">In Stock</h2>
                    <p className="text-3xl">120</p>
                </div>
                <div className="bg-white shadow px-6 py-8 rounded-2xl text-center">
                    <h2 className="text-xl font-semibold mb-2">Out of Stock</h2>
                    <p className="text-3xl">30</p>
                </div>
                <div className="bg-white shadow px-6 py-8 rounded-2xl text-center">
                    <h2 className="text-xl font-semibold mb-2">Low Stock</h2>
                    <p className="text-3xl">10</p>
                </div>
            </div>
            <div className="bg-white shadow p-8 rounded-2xl">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <form
                            className="relative flex items-center w-full md:w-auto"
                            role="search"
                            aria-label="Search products"
                        >
                            <Search
                                className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                                aria-hidden="true"
                            />
                            <input
                                id="product-search"
                                type="search"
                                name="query"
                                aria-label="Search products"
                                placeholder="Search products..."
                                className="w-[80%] pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </form>

                        <div className="flex items-center gap-2">
                            <label htmlFor="product-category" className="sr-only">
                                Filter by category
                            </label>
                            <select
                                id="product-category"
                                name="category"
                                className="py-2 px-4 border border-gray-300 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                aria-label="Filter products by category"
                                defaultValue=""
                            >
                                <option value="">All categories</option>
                                <option value="cat1">Category 1</option>
                                <option value="cat2">Category 2</option>
                                <option value="cat3">Category 3</option>
                            </select>
                            <button
                                type="button"
                                className="py-2 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                Add Product
                            </button>
                        </div>

                    </div>
                    <div className="mt-6 bg-gray-50 rounded-xl overflow-hidden">
                        <table className="w-full">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="text-left p-4 font-semibold text-gray-700">Product Name</th>
                                        <th className="text-left p-4 font-semibold text-gray-700">Category</th>
                                        <th className="text-left p-4 font-semibold text-gray-700">Price</th>
                                        <th className="text-left p-4 font-semibold text-gray-700">Stock</th>
                                        <th className="text-left p-4 font-semibold text-gray-700">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                                        <td className="p-4">Sample Product 1</td>
                                        <td className="p-4">Category 1</td>
                                        <td className="p-4 font-medium">$10.00</td>
                                        <td className="p-4">100</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                                                <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                                        <td className="p-4">Sample Product 2</td>
                                        <td className="p-4">Category 2</td>
                                        <td className="p-4 font-medium">$15.00</td>
                                        <td className="p-4">50</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                                                <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">Sample Product 3</td>
                                        <td className="p-4">Category 1</td>
                                        <td className="p-4 font-medium">$8.00</td>
                                        <td className="p-4">200</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                                                <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                        </table>
                    </div>
                </div>
        </div>
    );
}