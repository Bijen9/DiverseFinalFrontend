import { Modal, Button, Group, Text, Badge } from '@mantine/core';
import logo from "../../components/assets/diverselogoblack.svg"
import Image from 'next/image';
import Googlelogo from '../../components/assets/google-logo.svg'
import {GoogleLogin} from "../../components/GoogleLogin";

interface SignInModalProps {
    opened: boolean
    onClose: () => void
}

export default function SignInModal({opened, onClose}:SignInModalProps) {
 

  return (
    <>
      <Modal opened={opened} onClose={onClose} size="sm" withCloseButton={false}  centered color='gray' 
      styles={{
    content: {
      backgroundColor: '#f1f0f0', // light gray
    },
  }}
      >
        <div className='flex justify-center'>

        <Image
        src={logo}
        alt='logo'
        width={180}
        height={180}

        />
        </div>
        <div className='flex flex-col justify-center text-center space-y-4 pt-4'>

        <h1 className='text-2xl font-body font-bold'>Continue with google</h1>
        <h1 className='font-body text-gray-600'>You can check your purchased tickets</h1>
        <button className='bg-white py-3 rounded-lg border border-gray-300 flex justify-center gap-x-3' onClick={()=>GoogleLogin()}>
        <Image
        src={Googlelogo}
        alt='gogglelogo'
        />

       <span >

            Log in with Google
       </span>
        </button>
        </div>

       

       
      </Modal>

     
    </>
  );
}