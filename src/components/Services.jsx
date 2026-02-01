import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBoxArchive, faCheck, faCheckDouble, faCheckSquare, faHeadset, faMicrophone, faMoneyBill, faShield, faShieldBlank, faShieldCat, faSquareCheck } from '@fortawesome/free-solid-svg-icons'
import { faMoneyCheck } from '@fortawesome/free-solid-svg-icons/faMoneyCheck'

const Services = () => {
  const services =[
    {
      id: 1,
      icon: <FontAwesomeIcon icon={faBoxArchive} />,
      name: 'Ship It Free',
      description: 'Free delivery on all qualifying orders, straight to your door.'
    },
    {
      id: 2,
      icon: <FontAwesomeIcon icon={faMoneyBill} />,
      name: 'Money-Back Guarantee',
      description: 'Return your item for a full refund if it doesn’t meet your expectations.'
    },
    {
      id: 3,
      icon: <FontAwesomeIcon icon={faHeadset} />,
      name: '24/7 Customer Support',
      description: 'Our team is available 24/7 to address your inquiries.'
    },
    {
      id: 4,
      icon: <FontAwesomeIcon icon={faSquareCheck} />,
      name: 'Safe Checkout',
      description: 'Your payment details are always protected with advanced security.'
    }
  ]

  return (
    <div className='my-14 mx-8 grid gap-12 md:grid-cols-2 xl:grid-cols-4'>
      {services.map((service) => (
        <div className="flex flex-col gap-3" key={service.id}>
          <div className='text-2xl bg-light w-fit p-2 rounded-sm'>{service.icon}</div>
          <h1 className='text-2xl '>{service.name}</h1>
          <p className='text-lg'>{service.description}</p>
        </div>
      ))}
    </div>
  )
}

export default Services
