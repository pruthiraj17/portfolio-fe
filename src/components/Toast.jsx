import React, { useEffect } from "react";

const Toast = ({ message, type = "info", onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3500);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div
            className={`fixed top-6 right-6 z-50 px-6 py-3 rounded shadow-lg text-white font-semibold transition-all duration-300 animate-fadeIn
                ${type === "error" ? "bg-red-600" : type === "success" ? "bg-green-600" : "bg-gray-800"}`}
        >
            {message}
        </div>
    );
};

export default Toast;