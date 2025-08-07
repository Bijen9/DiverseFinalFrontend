"use client";

import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import whatsapp from "../components/assets/whatsapp.svg"
import Link from 'next/link';
import Image from 'next/image';

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <Link
       href="https://wa.me/447412518018?text=Hello%20Diverse%20Creations,%20I'm%20interested%20in%20your%20adventure%20events!"
      target="_blank"
      rel="noopener noreferrer"
    
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center  rounded-full text-white shadow-lg hover:scale-105 transition-all duration-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
      aria-label="Contact us on WhatsApp"
      >
        

      <Image
      src={whatsapp}
      alt="whatsapplogo"
      width={50}
        height={50}
        

      />
        

      
    </Link>
  );
}