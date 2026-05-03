"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { products } from '@/data/products'

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}

export default function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-sm tracking-[0.2em] uppercase mb-4 font-medium">New Collection</h2>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
              Timeless Elegance<br />for the Modern Soul
            </h1>
            <Link 
              href="/products" 
              className="inline-block bg-white text-black px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:bg-black hover:text-white transition-colors duration-300"
            >
              Discover Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6 container mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl font-serif mb-4">Featured Essentials</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Curated pieces designed to elevate your everyday wardrobe with uncompromising quality and minimalist aesthetics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeUp} className="group cursor-pointer">
                <Link href={`/products/${product.id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-muted">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">{product.name}</h3>
                    <p className="text-muted-foreground">${product.price.toFixed(2)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-16">
            <Link 
              href="/products" 
              className="inline-block border border-border px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
            >
              View Entire Collection
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
