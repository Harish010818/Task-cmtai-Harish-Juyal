import { LuFacebook, LuInstagram, LuTwitter, LuLinkedin } from "react-icons/lu";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { LuPhone, LuMail} from "react-icons/lu";


const Footer = () => {
    return (
        <>
            <footer className="bg-white pt-16 pb-8  font-sans">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Top Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        {/* Logo & Description */}
                        <div className="space-y-6">
                            <a href="/" className="block">
                                <div className="relative w-[200px] h-[60px]">
                                    <img
                                        src="https://www.empireblue.in/_next/image?url=%2Flogo1.png&w=640&q=75"
                                        alt="Empire Blue"
                                        className="object-contain h-full w-full"
                                    />
                                </div>
                            </a>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Providing clean and safe water solutions for a healthier tomorrow.
                                Our commitment to quality and innovation makes us the trusted
                                choice in water treatment.
                            </p>
                            <div className="flex items-center gap-4">
                                <a
                                    className="text-gray-400 hover:text-[#1D22BF] transition-colors"
                                    href="https://www.facebook.com/profile.php?id=61580030567585"
                                >
                                    <LuFacebook className="w-5 h-5" />
                                </a>
                                <a
                                    className="text-gray-400 hover:text-[#1D22BF] transition-colors"
                                    href="#"
                                >
                                    <LuTwitter  className="w-5 h-5" />
                                </a>
                                <a
                                    className="text-gray-400 hover:text-[#1D22BF] transition-colors"
                                    href="#"
                                >
                                    <LuInstagram className="w-5 h-5" />
                                </a>
                                <a
                                    className="text-gray-400 hover:text-[#1D22BF] transition-colors"
                                    href="https://www.linkedin.com/company/empire-blue/?viewAsMember=true"
                                >
                                    <LuLinkedin className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-gray-900 font-semibold mb-6 text-xl">
                                Quick Links
                            </h3>
                            <ul className="space-y-4">
                                <li>
                                    <a
                                        href="/about"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/services"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        Our Services
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        Latest News
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Our Services */}
                        <div>
                            <h3 className="text-gray-900 font-semibold mb-6 text-xl">
                                Our Services
                            </h3>
                            <ul className="space-y-4">
                                <li>
                                    <a
                                        href="/services/water-testing"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        Water Testing
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/services/purification"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        Water Purification
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/services/treatment"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        Water Treatment
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/services/consultation"
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                    >
                                        Expert Consultation
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Us */}
                        <div>
                            <h3 className="text-gray-900 font-semibold mb-6 text-xl">
                                Contact Us
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <HiOutlineLocationMarker className="w-5 h-5 text-[#1D22BF] mt-1" />
                                    <span className="text-gray-600">
                                        Empire Blue Pvt. Ltd.
                                        <br />
                                        Chhindwara, Madhya Pradesh
                                        <br />
                                        India
                                    </span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <LuPhone className="w-5 h-5 text-[#1D22BF]" />
                                    <a
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                        href="tel:+919876543210"
                                    >
                                        +91 8867268719
                                    </a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <LuMail className="w-5 h-5 text-[#1D22BF]" />
                                    <a
                                        className="text-gray-600 hover:text-[#1D22BF] transition-colors"
                                        href="mailto:info@empireblue.in"
                                    >
                                        info@empireblue.in
                                    </a>
                                </li>
                            </ul>

                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t pt-8 border-gray-300">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-600 text-sm">
                                © {new Date().getFullYear()} Empire Blue. All rights reserved.
                            </p>
                            <div className="flex items-center gap-6">
                                <a
                                    href="/privacy-policy"
                                    className="text-gray-600 hover:text-[#1D22BF] transition-colors text-sm"
                                >
                                    Privacy Policy
                                </a>
                                <a
                                    href="/terms"
                                    className="text-gray-600 hover:text-[#1D22BF] transition-colors text-sm"
                                >
                                    Terms of Service
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer;