import Link from "next/link";

export default function Deliverable() {
    return (
        <section
            id="deliverable"
            className="min-h-screen border-t border-gray-200 px-8 py-32"
        >
            <div className="max-w-6xl mx-auto">

                {/* Title */}
                <h2 className="text-5xl font-bold mb-20">
                    DELIVERABLE
                </h2>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Product 1 */}
                    <div className="border border-gray-200 rounded-3xl p-8 shadow-sm">
                        {/* dammy frame */}
                        {/* <div className="h-48 bg-gray-100 rounded-2xl mb-6" /> */}
                        <img
                            src="/product.png"
                            alt="Product 1"
                            className=" h-48   w-full    object-cover rounded-2xl mb-6"
                        />

                        <h3 className="text-2xl font-bold mb-4">
                            Product 1
                        </h3>

                        <p className="text-gray-600 leading-8 mb-8">
                            これは試作品1です。
                        </p>

                        <Link
                            href="production1"
                            className="
                                inline-block
                                bg-black
                                text-white
                                px-6
                                py-3
                                rounded-full
                                hover:bg-gray-800
                                transition
                            "
                        >
                            View More
                        </Link>

                    </div>

                    {/* Product 2 */}
                    <div className="border border-gray-200 rounded-3xl p-8 shadow-sm">

                        <img
                            src="/product.png"
                            alt="Product 2"
                            className=" h-48   w-full    object-cover rounded-2xl mb-6"
                        />

                        <h3 className="text-2xl font-bold mb-4">
                            Product 2
                        </h3>

                        <p className="text-gray-600 leading-8 mb-8">
                            これは試作品2です。
                        </p>

                        <Link
                            href="production2"
                            className="
                                inline-block
                                bg-black
                                text-white
                                px-6
                                py-3
                                rounded-full
                                hover:bg-gray-800
                                transition
                            "
                        >
                            View More
                        </Link>

                    </div>

                    {/* Product 3 */}
                    <div className="border border-gray-200 rounded-3xl p-8 shadow-sm">

                        <img
                            src="/product.png"
                            alt="Product 3"
                            className=" h-48   w-full    object-cover rounded-2xl mb-6"
                        />

                        <h3 className="text-2xl font-bold mb-4">
                            Product 3
                        </h3>

                        <p className="text-gray-600 leading-8 mb-8">
                            これは試作品3です。
                        </p>

                        <Link
                            href="production3"
                            className="
                                inline-block
                                bg-black
                                text-white
                                px-6
                                py-3
                                rounded-full
                                hover:bg-gray-800
                                transition
                            "
                        >
                            View More
                        </Link>

                    </div>

                </div>
            </div>
        </section>
    );
}
