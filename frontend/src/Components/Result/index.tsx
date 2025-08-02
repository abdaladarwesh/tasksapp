import type { ReactNode } from "react";
import { motion } from "framer-motion";



function Result({ input, isOn }: { input: string, isOn: boolean }): ReactNode {
    return (
        isOn ?
            <motion.div
                key={input}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex flex-col text-center tems-center justify-center w-[98%] h-[55%] bg-gray-700/80 rounded-md m-1 mb-1"
            >
                <p className="text-white text-lg">{input}</p>

            </motion.div>
            : <div className="flex flex-col text-center tems-center justify-center w-[98%] h-[55%] rounded-md m-1 mb-1"></div>
    );
}


export default Result;