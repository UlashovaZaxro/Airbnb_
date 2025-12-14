"use client";

import {useQueryState, 
        parseAsArrayOf,
        parseAsString,
        parseAsInteger,
} from "nuqs"

    const amenities = [
        'POOL',
        'GYM',
        'PARKING',
        'AIR_CONDITIONING',
        'HEATING',
        'WIFI',
        'LAUNDRY',
        'PET_FRIENDLY',
        'BALCONY'
    ];


function Filters() {
    const [minPrice, setMinPrice] = useQueryState("minPrice");
    const [maxPrice, setMaxPrice] = useQueryState("maxPrice");
    const [bedrooms, setBedrooms] = useQueryState("bedrooms");
    const [bathrooms, setBathrooms] = useQueryState("bathrooms");
    const [type, setType] = useQueryState("type");  
    const [amenitiesSelected, setAmenitiesSelected] = useQueryState("amenities",
        parseAsArrayOf(parseAsString)
    );

    return (
        <aside className="w-full lg:w-1/3 xl:w-1/4 border-r border-gray-200 p-5 space-y-6">
        {/* PRICE RANGE */}
        <div>
            <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>

            {/* Slider */}
            <input
            type="range"
            min="0"
            max="5000"
            className="w-full accent-black"
            />

            {/* Inputs */}
            <div className="flex gap-3 mt-3">
            <input
                onChange={(e) =>
                    setMinPrice(e.target.value ? e.target.value : null)
                }
                type="number"
                placeholder="$ Min"
                className="w-1/2 rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <input
                onChange={(e) => 
                    setMaxPrice(e.target.value ? e.target.value : null)
                }
                type="number"
                placeholder="$ Max"
                className="w-1/2 rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            </div>
        </div>

        {/* BEDROOMS */}
        <div>
            <h3 className="font-semibold text-gray-800 mb-3">Bedrooms</h3>
            <div className="flex flex-wrap gap-2">
            {["Any", "1", "2", "3", "4", "5+"].map((b) => (
                <button
                onClick={
                    () => setBedrooms(b === "Any" ? null : b)
                }
                key={b}
                className="rounded-full border border-gray-300 px-4 py-1 text-sm hover:bg-white hover:text-black cursor-pointer"
                >
                {b}
                </button>
            ))}
            </div>
        </div>

        {/* BATHROOMS */}
        <div>
            <h3 className="font-semibold text-gray-800 mb-3">Bathrooms</h3>
            <div className="flex flex-wrap gap-2">
            {["Any", "1", "2", "3", "4", "5+"].map((b) => (
                <button
                onClick={
                    () => setBathrooms(b === "Any" ? null : b === "5+" ? "5" : b)
                }
                key={b}
                className="rounded-full border border-gray-300 px-4 py-1 text-sm hover:bg-white hover:text-black cursor-pointer"
                >
                {b}
                </button>
            ))}
            </div>
        </div>

        {/* PROPERTY TYPE */}
        <div>
            <h3 className="font-semibold text-gray-800 mb-3">Property Type</h3>
            <div className="grid grid-cols-2 gap-3">
            <button className="rounded-lg border border-gray-300 py-4 hover:bg-gray-100 hover:text-black cursor-pointer"
                onClick={() => setType("HOUSE")}
                >
                🏠 House
            </button>
            <button className="rounded-lg border border-gray-300 py-4 hover:bg-gray-100 hover:text-black cursor-pointer"
                onClick={() => setType("APARTMENT")}
                >
                🏢 Apartment
            </button>
            </div>
        </div>

        {/* AMENITIES */}
        <div>
            <h3 className="font-semibold text-gray-800 mb-3">Amenities</h3>
            <div className="space-y-2 text-sm">
            {amenities.map((a) => (
                <label key={a} className="flex items-center gap-2">
                <input type="checkbox" className="accent-black" />
                {a}
                </label>
            ))}
            </div>
        </div>

        {/* LANGUAGE */}
        <div>
            <h3 className="font-semibold text-gray-800 mb-3">Host Language</h3>
            <div className="space-y-2 text-sm">
            {["English", "Russian", "Spanish", "French"].map((l) => (
                <label key={l} className="flex items-center gap-2">
                <input type="radio" name="language" className="accent-black" />
                {l}
                </label>
            ))}
            </div>
        </div>

        {/* BUTTON */}
        <button className="w-full rounded-lg bg-black py-3 text-white font-medium hover:bg-gray-900">
            Show Results
        </button>
        </aside>
    );
}

export default Filters;
