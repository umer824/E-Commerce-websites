"use client"

import { use, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { products } from '@/data/products'
import { useStore } from '@/store/useStore'
import { ShoppingBag, Heart } from 'lucide-react'

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const product = products.find(p => p.id === resolvedParams.id)
  const [quantity, setQuantity] = useState(1)
  
  const { addToCart, toggleWishlist, wishlist } = useStore()

  if (!product) {
    notFound()
  }

  const isWishlisted = wishlist.includes(product.id)

  const handleAddToCart = () => {
    addToCart(product, quantity)
    // Optional: trigger toast
  }

  return (
    <div className="container mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[3/4] bg-muted w-full overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Info */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <p className="text-muted-foreground text-sm uppercase tracking-wider mb-4">{product.category}</p>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">{product.name}</h1>
          <p className="text-2xl mb-8">${product.price.toFixed(2)}</p>
          
          <p className="text-muted-foreground leading-relaxed mb-12 max-w-lg">
            {product.description}
          </p>

          <div className="flex items-center gap-6 mb-12">
            <div className="flex items-center border border-border">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center hover:bg-muted transition-colors"
              >-</button>
              <span className="w-12 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center hover:bg-muted transition-colors"
              >+</button>
            </div>
            <p className="text-sm text-muted-foreground">
              {product.inStock ? 'In Stock and ready to ship' : 'Out of Stock'}
            </p>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-accent text-accent-foreground h-14 flex items-center justify-center gap-2 uppercase tracking-widest text-sm font-medium hover:bg-black/90 transition-colors disabled:opacity-50"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
            <button 
              onClick={() => toggleWishlist(product.id)}
              className="w-14 h-14 border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-accent' : ''}`} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
