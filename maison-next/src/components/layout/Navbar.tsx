"use client"

import Link from 'next/link'
import { useStore } from '@/store/useStore'
import { ShoppingBag, Heart, User, Search } from 'lucide-react'

export function Navbar() {
  const { cart, wishlist } = useStore()
  
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const wishlistCount = wishlist.length

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-2xl font-serif tracking-widest font-bold">
            MAISON
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/products" className="hover:text-muted-foreground transition-colors">Shop</Link>
            <Link href="/products?category=new" className="hover:text-muted-foreground transition-colors">New Arrivals</Link>
            <Link href="/about" className="hover:text-muted-foreground transition-colors">House</Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-5">
          <button className="hover:text-muted-foreground transition-colors" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          
          <Link href="/account" className="hover:text-muted-foreground transition-colors" aria-label="Account">
            <User className="w-5 h-5" />
          </Link>

          <Link href="/wishlist" className="hover:text-muted-foreground transition-colors relative" aria-label="Wishlist">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 w-4 h-4 bg-accent text-accent-foreground rounded-full text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" className="hover:text-muted-foreground transition-colors relative" aria-label="Cart">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 w-4 h-4 bg-accent text-accent-foreground rounded-full text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
