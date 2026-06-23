import React from 'react'
import Card from './components/Card';
import Mainitems from './components/Mainitems';
import { motion } from 'framer-motion';
export default function App(){
  return (
    <motion.div
    initial={{opacity:0,y:50}}
    animate={{opacity:1,y:0}}
    transition={{duration:1.9,ease:'easeOut'}}
    className='card-container'
    >

    <Card/>
    <Mainitems/>
    </motion.div>
    
  );
}
