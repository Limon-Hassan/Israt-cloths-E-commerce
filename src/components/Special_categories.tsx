import React from 'react'
import Container from './container/Container'

const Special_categories = () => {
  return (
      <section className="py-12 bg-red-300/30 ">
          <Container className="mx-auto max-w-370">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div>
                      <img className='w-full h-full object-cover' src="/images/eid.jpg" alt="eid" />
                  </div>
                  <div>
                      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-3 mb-3">
                          <img className='w-87.5 h-87.5 object-cover' src="/images/eid-2.jpeg" alt="eid" />
                          <img className='w-87.5 h-87.5 object-cover' src="/images/3.jpg-1.jpeg" alt="eid" />
                      </div>
                      <img src="/images/Web-Add-7.jpg" alt="eid" />
                 </div>
              </div>
          </Container>
    </section>
  )
}

export default Special_categories