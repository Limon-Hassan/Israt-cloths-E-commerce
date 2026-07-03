import React from 'react'
import Container from './container/Container'

const Powder_Items = () => {
    return (
        <div className="py-15 bg-red-300/30">
            <Container className="mx-auto max-w-[1580px]">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <img className="w-full h-48 sm:h-55 lg:h-65 object-cover rounded-md" src="/images/golap.jpg" alt="golap" />
                    <img className="w-full h-48 sm:h-55 lg:h-65 object-cover rounded-md" src="/images/mehdi.jpg" alt="mehdi" />
                    <img className="w-full h-48 sm:h-55 lg:h-65 object-cover rounded-md" src="/images/halbal.jpg" alt="halbal" />
                </div>
            </Container>
        </div>
    )
}

export default Powder_Items